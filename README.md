# Nirmaya AI 

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=30&duration=2600&pause=850&color=0F766E&center=true&vCenter=true&width=850&lines=Nirmaya+AI+V2;Exploring+Healthcare+Document+Workflows;Designing+Grounded+Information+Retrieval" alt="Animated title: Nirmaya AI V2, exploring healthcare document workflows, and designing grounded information retrieval" />
</p>

<p align="center">
  <strong>Engineering a scalable foundation for AI-assisted healthcare information workflows.</strong>
  <br />
  <sub>Version 2 · AI Infrastructure · Cloud Engineering</sub>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-0F766E.svg" />
  <img alt="Status" src="https://img.shields.io/badge/Status-Under%20Development-64748b.svg" />
</p>

---

### Overview

Nirmaya AI V2 is an early-stage project for exploring AI-assisted healthcare document workflows and information retrieval. The repository now contains a frontend-only, responsive product prototype with synthetic data. Backend APIs, persistence, real authentication, document processing, and AI integrations are not implemented.

## Engineering principles

These principles describe the intended direction for implementation:

- **Modularity:** define clear boundaries between user experience, APIs, data, and AI services.
- **Data integrity:** make persistence and document lifecycle explicit and reviewable.
- **Grounded AI:** design retrieval and source tracking so responses can be evaluated against their inputs.
- **Security by design:** plan for least-privilege access, secret handling, and data isolation before sensitive data is introduced.
- **Operability:** include observability, recovery, and cost controls when infrastructure is selected.

## Project status

| Area | Evidence in this repository | Status |
| --- | --- | --- |
| Frontend | Next.js App Router prototype with landing, dashboard, records, assistant, insights, profile, settings, and mock account screens | Implemented with synthetic browser-only interactions |
| Backend and API | No FastAPI source, API routes, worker, or database connection | Not implemented |
| AWS and Bedrock | No SDK configuration, model IDs, or infrastructure definitions | Not verified or configured |
| Embeddings and vector search | No embedding code, index, or retrieval implementation | Not implemented |
| PostgreSQL | No connection settings, schema, ORM models, or migrations | Not implemented |
| Frontend tooling | `frontend/package.json`, lockfile, TypeScript, Tailwind CSS, ESLint, and Next.js build configuration | Configured |
| Product documentation | Requirements and architecture in `docs/` | Documented; database design and setup guide remain to be added |
| License | Root `LICENSE` file | MIT |

The dashboard, assistant, charts, and record library use fictional data. Forms, uploads, and assistant replies are demonstrations only; they do not create accounts, transmit files, call a backend, or provide medical advice.

### Repository snapshot

This chart separates the implemented frontend prototype from the backend capabilities that remain unimplemented.

```mermaid
pie showData
    title Current implementation areas
    "Frontend prototype" : 1
    "Backend and data services not implemented" : 4
    "Project documentation" : 3
```

## Architecture concept

The frontend box is implemented as a prototype. Dashed arrows show planned interactions that are not connected yet. Storage, vector search, model inference, and service boundaries remain undecided.

```mermaid
flowchart LR
    U -->|prototype| FE[Next.js frontend]
    FE -. future request .-> API[FastAPI backend, not implemented]
    API -. metadata .-> DB[(PostgreSQL, proposed)]
    API -. submit document .-> ING[Ingestion and processing]
    ING -. original files .-> STORE[Document storage, undecided]
    ING -. vectors .-> IDX[Vector search, undecided]
    API -. query and context .-> RET[Retrieval orchestration]
    IDX -. matching passages .-> RET
    RET -. prompt .-> MODEL[Foundation model, undecided]
    MODEL -. response .-> API
```

The frontend currently uses local synthetic data and does not call an API. No queues, network topology, failure handling, or authorization flow are implemented. A backend implementation should define component ownership, check access before retrieval, handle partial failures and retries, and retain enough source information to inspect how a response was produced.

### Document workflow concept

The sequence below sketches a possible request path. It is illustrative only; none of these services or steps are implemented in this repository.

```mermaid
sequenceDiagram
    actor User
    participant App as Future application
    participant API as Future API
    participant Retrieval as Retrieval service, undecided
    participant Model as Model provider, undecided
    User->>App: Ask a question
    App->>API: Send question and access context
    API->>Retrieval: Find permitted source passages
    Retrieval-->>API: Return passages with source references
    API->>Model: Request an answer grounded in passages
    Model-->>API: Return generated response
    API-->>App: Answer with source references
    App-->>User: Show response and sources
```

## Technology direction

The frontend is built with Next.js, TypeScript, Tailwind CSS, Recharts, and Lucide React. The project brief names Python, FastAPI, SQLAlchemy, PostgreSQL, and future AWS services; those backend and cloud technologies are not configured or integrated yet. There is no evidence here of S3, OpenSearch, Aurora, RDS, Lambda, ECS, EKS, or any other named AWS service.

No AWS region, IAM role, credential method, network policy, or encryption configuration is defined. Record selected services and their operational responsibilities when they are implemented; do not treat this section as a deployment inventory.

## AI, embeddings, and retrieval

No foundation model or embedding model identifiers, inference calls, prompt templates, token limits, retries, or response validation are present. It is not possible to confirm whether future inference or embedding generation will use Bedrock or another provider.

There is no chunking policy, embedding dimension, vector index, similarity metric, metadata filter, retrieval access control, or source attribution implementation. Retrieval-augmented generation (RAG), citations, and grounded responses are not available capabilities at this stage.

## Data and document lifecycle

There is no PostgreSQL connection configuration, schema, SQLAlchemy model, relationship, transaction policy, connection pool, or Alembic migration. No database initialization or migration command can be recommended from the current source. Add versioned migrations and a reviewed initialization workflow before depending on a schema.

There is also no upload endpoint, file validation, malware scanning, OCR or parser, background worker, object storage integration, retention rule, or deletion workflow. Supported file formats, size limits, processing guarantees, and data lifecycle behavior remain undefined.

### Document lifecycle concept

This state diagram is a planning aid for a future ingestion flow. Its states and transitions are not implemented or guaranteed behavior.

```mermaid
stateDiagram-v2
    [*] --> Received
    Received --> Validating
    Validating --> Rejected: Invalid or unsupported
    Validating --> Processing: Accepted
    Processing --> Indexed: Processing succeeds
    Processing --> Failed: Processing error
    Failed --> Processing: Retry, if allowed
    Indexed --> DeletionRequested: Retention or user request
    Rejected --> Deleted
    DeletionRequested --> Deleted
    Deleted --> [*]
```

## Repository layout

```text
.
├── docs/
│   ├── architecture.md
│   └── requirements.md
├── frontend/
│   ├── app/          # App Router pages and global styles
│   ├── components/   # Shared UI, layout, and chart components
│   ├── lib/          # Synthetic data and utilities
│   ├── types/
│   └── package.json
├── LICENSE
└── README.md
```

The backend folders from the planned architecture have not been created yet.

## Local setup

### Frontend prototype

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. The prototype includes the landing page, mock login and registration screens, dashboard, medical record library, scripted assistant, health insights, profile, and settings. It does not connect to an API or store submitted form data or uploaded files.

To verify the frontend:

```bash
npm run lint
npm run typecheck
npm run build
```

The frontend uses the Node.js version supported by Next.js 15 (Node.js 18.18 or later). The lockfile pins the resolved dependency tree.

## Configuration and developer commands

Frontend dependencies and scripts are declared in `frontend/package.json`. `frontend/.env.example` reserves a public API base URL for a future backend connection; the current prototype does not read it or make API requests. Never put server secrets in `NEXT_PUBLIC_*` variables.

The FastAPI backend, database configuration, and backend commands are not available yet. When introduced, keep backend secrets separate from frontend environment variables, provide placeholder-only examples, validate required values at startup, and exclude real `.env` files and credentials from version control. Never commit access keys, tokens, private keys, or health data.

## Security and privacy

The frontend prototype does not implement authentication, authorization, encryption, audit logging, secret management, backups, monitoring, incident response, or data retention. Its fictional sample content is not evidence that health information is protected or that the system meets HIPAA or another regulatory requirement. Compliance depends on the implemented system, operating practices, contracts, and applicable jurisdiction.

Before processing real or sensitive health information, design and review:

- Data classification, permitted uses, retention, deletion, and backup behavior.
- Least-privilege access for users, operators, and service identities.
- Encryption and key management for network traffic, storage, and backups.
- Tenant and patient-level isolation for database records and retrieved passages.
- Logging and tracing that avoid unnecessary document contents and sensitive identifiers.
- Dependency maintenance, audit trails, incident response, and tested restore procedures.
- Applicable privacy, security, and regulatory obligations.

These are implementation requirements to address, not protections supplied by the current repository.

## Deployment and operations

There are no container definitions, CI/CD workflows, infrastructure-as-code files, Kubernetes manifests, or deployment runbooks. No deployment target or AWS topology can be confirmed. Do not provision production infrastructure from the conceptual diagram alone.

When deployment is implemented, document the reviewed infrastructure, IAM policies, network boundaries, secrets source, health checks, logs and metrics, alerting, backup and restore process, and recovery steps.

## Roadmap

These are suggested next steps; the frontend prototype is already in place:

1. Design the initial PostgreSQL schema and add the FastAPI modular monolith.
2. Add a local PostgreSQL connection, health endpoint, and backend tests.
3. Connect frontend flows to API endpoints after authentication and patient ownership behavior are defined.
4. Select private document storage, extraction, retrieval, and AI providers only when those capabilities are scoped.
5. Add reviewed infrastructure, observability, backup and restore, and deployment procedures.
6. Complete privacy, security, and regulatory reviews before handling real health data.

### Roadmap timeline

This is a dependency-oriented view of the suggested sequence, with no dates or delivery commitments implied.

```mermaid
gantt
    title Suggested implementation sequence (undated)
    dateFormat X
    axisFormat %s
    section Foundations
    Define workflows and boundaries :a1, 0, 1
    Select storage and services    :a2, after a1, 1
    section Core capabilities
    Build ingestion and retrieval  :b1, after a2, 2
    Add migrations and checks      :b2, after a2, 1
    section Operations
    Review security and privacy    :c1, after b1, 1
    Add deployment and recovery    :c2, after b2, 1
```

## Contributing

Contribution and review workflows have not been established yet. For documentation changes, keep the scope focused, verify claims against tracked files, and update the project status table when repository capabilities change. Before proposing an implementation, describe its setup, configuration, and security implications. Include appropriate tests and security review as application code is introduced.

## License

This project is distributed under the [MIT License](LICENSE).

---


 
