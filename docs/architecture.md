# Niramaya AI 2.0 System Architecture

**Status:** Backend foundation and initial modular monolith implemented; AWS integrations remain future work
**Architecture style:** Modular monolith
**Scope:** Local foundation and boundaries for future product capabilities. This document does not describe a deployed system.

## Goals

- Build one Next.js web application, one FastAPI application, and one PostgreSQL database.
- Keep product capabilities in clear backend modules within one deployable application.
- Establish patient ownership checks before patient data is accessed.
- Keep document bytes outside PostgreSQL and keep credentials outside source control.
- Leave seams for future identity, file storage, extraction, and AI integrations without provisioning cloud services in Phase 1.

## System context

```mermaid
flowchart LR
    Patient[Patient] -->|uses| Web[Next.js frontend]
    Web -->|HTTPS in deployment / local HTTP in development| API[FastAPI modular monolith]
    API -->|SQLAlchemy| DB[(PostgreSQL)]
    API -. future integration boundary .-> Identity[Identity provider]
    API -. future integration boundary .-> Files[Private document storage]
    API -. future integration boundary .-> AI[Extraction and AI providers]
```

The solid lines represent the Phase 1 application shape. The dashed components are future boundaries only: no AWS service or provider is selected or integrated by this architecture.

## Main components

### Next.js frontend

The frontend serves the patient-facing user interface and calls the FastAPI API. It contains presentation and interaction logic, but it is not an authority for access control. The backend must independently authenticate the caller and authorize every patient-owned resource request.

The browser may receive only values explicitly intended to be public, such as the API base URL. Database credentials, signing keys, provider credentials, and other server secrets remain backend-only.

### FastAPI backend

The backend is one deployable application with modules organized by product capability. API routes translate HTTP requests and responses. Services hold business rules and coordinate work. Database models and repositories handle persistence. Pydantic schemas define validated API input and output. Provider-specific code is behind service interfaces so future integrations do not spread across routes and domain logic.

Suggested module layout:

```text
backend/app/
├── api/          # route registration and HTTP dependencies
├── core/         # settings, errors, security primitives
├── database/     # engine, sessions, base model, migrations integration
├── users/        # patient identity and account boundary
├── documents/    # document metadata and lifecycle
├── records/      # extracted records and lab results
├── conversations/# conversations and messages
├── services/     # shared integration interfaces as needed
└── main.py       # application construction
```

Capability modules may have their own `models.py`, `schemas.py`, `service.py`, and `router.py` as they grow. The directory layout should stay proportional to actual code; avoid empty abstraction layers.

### PostgreSQL

PostgreSQL is the source of truth for account references, document metadata, extracted medical records, lab results, conversations, messages, and future document-chunk metadata. SQLAlchemy provides application persistence access, and schema changes are applied through versioned migrations.

Raw uploaded file contents are not stored in PostgreSQL. The eventual private file-storage provider is undecided. Future chunk/vector storage and indexing will be designed when retrieval implementation is in scope.

## Backend request flow

```mermaid
sequenceDiagram
    actor Patient
    participant Browser as Next.js frontend
    participant API as FastAPI route
    participant Service as Capability service
    participant DB as PostgreSQL
    Patient->>Browser: Use a product workflow
    Browser->>API: Send request
    API->>API: Validate input and establish caller identity
    API->>Service: Pass validated request and patient context
    Service->>Service: Enforce ownership and business rules
    Service->>DB: Read or write through SQLAlchemy
    DB-->>Service: Return persisted result
    Service-->>API: Return application result
    API-->>Browser: Send response schema
    Browser-->>Patient: Display result and source context
```

The backend now has a local signed-token mode and a Cognito JWT verification path. Protected routes use the verified subject to resolve the internal user and scope data queries. See `backend/README.md` for operational setup and the remaining production security work. The local health endpoint is operational and does not expose patient data or secrets.

## Data ownership and security boundaries

- Every patient-owned record carries a patient ownership path in the data model.
- API routes obtain identity from trusted backend authentication context, never from an unchecked patient ID supplied by the browser.
- Services and database queries scope reads and writes by the authenticated patient. Resource identifiers alone do not grant access.
- Document storage, when selected, must be private and accessed only after backend authorization. The browser must not receive broad storage credentials.
- Configuration is loaded from environment variables. Frontend and backend have separate environment files and examples; real `.env` files are ignored by Git.
- Logs and telemetry must omit document contents, raw prompts containing health data, and unnecessary personal identifiers.
- Development and test fixtures use synthetic or public sample data only.

These are design requirements, not claims that protections have already been implemented.

## Document and AI integration boundaries

Document upload, parsing, retrieval, and AI inference are future capabilities. Their provider-specific clients should be called from backend services, not directly from frontend code or general database models. An integration should return validated results with provenance and explicit failure states. AI responses should be grounded in authorized source material and preserve source references.

The Phase 1 foundation does not select a model, OCR provider, object store, vector index, queue, or cloud runtime. A future asynchronous processing mechanism can be introduced if processing time and reliability requirements justify it; it is not required to stand up the initial foundation.

## Local development and production shape

For local development, Docker Compose can run the API and PostgreSQL; each component has separate configuration. The frontend still uses synthetic data and does not call the API. The backend API can also run directly with Python and a configured PostgreSQL instance.

Production topology, network boundaries, identity provider, document storage, deployment target, backups, monitoring, and recovery design remain undecided. No production deployment or compliance posture is implied by the local architecture.

## Architecture decisions

| Decision | Rationale |
| --- | --- |
| Modular monolith with one FastAPI deployable | Matches the product brief and keeps early deployment and local development straightforward while allowing capability boundaries. |
| Next.js frontend separated from the API | Keeps browser presentation separate from business rules, persistence, and server secrets. |
| PostgreSQL as the initial relational store | Supports related patient, document, record, and conversation data with constraints and transactions. |
| SQLAlchemy for persistence | Provides a clear Python persistence layer and supports explicit models and migration workflows. |
| Raw document bytes kept outside PostgreSQL | Separates large binary objects from relational metadata; the actual storage provider remains undecided. |
| Authentication provider deferred | Cognito is explicitly a future integration, and Phase 1 does not provision AWS. The data ownership boundary is still designed now. |
| No queue or microservices in Phase 1 | No processing workload or scale requirement currently justifies distributed infrastructure. |

## Key quality attributes

- **Security:** backend authorization, patient-scoped access, secret isolation, and data minimization.
- **Maintainability:** capability modules with clear route, service, schema, and persistence responsibilities.
- **Data integrity:** PostgreSQL constraints, transactions, and versioned migrations.
- **Grounding:** source provenance retained for extracted records and future generated responses.
- **Operability:** health checks and useful errors without sensitive content in logs.

## Open architecture decisions

- Identity provider and authentication implementation.
- Supported upload formats, maximum size, scanning, retention, and deletion semantics.
- Private document storage provider and access mechanism.
- Extraction/OCR and AI model providers, including evaluation and safety controls.
- Whether document processing requires a queue and worker after latency/retry needs are measured.
- Deployment platform, availability target, backup/restore objectives, and target market requirements.
