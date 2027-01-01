# Nirmaya AI V2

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

### Contents

- [Overview](#overview)
- [Engineering principles](#engineering-principles)
- [Project status](#project-status)
- [Repository snapshot](#repository-snapshot)
- [Architecture concept](#architecture-concept)
- [Document workflow concept](#document-workflow-concept)
- [Technology direction](#technology-direction)
- [AI, embeddings, and retrieval](#ai-embeddings-and-retrieval)
- [Data and document lifecycle](#data-and-document-lifecycle)
- [Document lifecycle concept](#document-lifecycle-concept)
- [Repository layout](#repository-layout)
- [Local setup](#local-setup)
- [Configuration and developer commands](#configuration-and-developer-commands)
- [Security and privacy](#security-and-privacy)
- [Deployment and operations](#deployment-and-operations)
- [Roadmap](#roadmap)
- [Roadmap timeline](#roadmap-timeline)
- [Contributing](#contributing)
- [License](#license)

### Overview

Nirmaya AI V2 is an early-stage project for exploring AI-assisted healthcare document workflows and information retrieval. The repository contains a responsive frontend prototype with synthetic data and a modular FastAPI backend with PostgreSQL models, migrations, protected APIs, and mocked external integrations. The frontend still uses local synthetic data and is not connected to the backend.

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
| Backend and API | Versioned FastAPI user, document, chat, and insights routes in `backend/` | Implemented; local storage remains a mock and runtime verification is pending |
| AWS and Bedrock | No SDK configuration, model IDs, or infrastructure definitions | Not verified or configured |
| Embeddings and vector search | No embedding code, index, or retrieval implementation | Not implemented |
| PostgreSQL | Async SQLAlchemy models, connection settings, and initial Alembic migration | Implemented; live database connection not yet verified |
| Frontend tooling | `frontend/package.json`, lockfile, TypeScript, Tailwind CSS, ESLint, and Next.js build configuration | Configured |
| Product documentation | Requirements, architecture, ER diagram, backend setup, and API reference | Documented |
| License | Root `LICENSE` file | MIT |

The dashboard, assistant, charts, and record library use fictional data. Forms, uploads, and assistant replies are demonstrations only; they do not create accounts, transmit files, call a backend, or provide medical advice.

### Repository snapshot

This chart separates implemented product surfaces from planned external integrations.

```mermaid
pie showData
    title Current implementation areas
    "Frontend prototype" : 1
    "Backend and data services" : 4
    "Project documentation" : 3
```

## Architecture concept

The frontend prototype and backend routes exist, but the frontend is not connected to them yet. Dashed arrows show future or unverified integrations. AWS storage, vector search, and model inference remain future work.

```mermaid
flowchart LR
    U -->|prototype| FE[Next.js frontend]
    FE -. future request; not connected .-> API[FastAPI backend routes]
    API -. SQLAlchemy; connection not runtime-verified .-> DB[(PostgreSQL)]
    API -. submit document .-> ING[Ingestion and processing]
    ING -. original files .-> STORE[Document storage, undecided]
    ING -. vectors .-> IDX[Vector search, undecided]
    API -. query and context .-> RET[Retrieval orchestration]
    IDX -. matching passages .-> RET
    RET -. prompt .-> MODEL[Foundation model, undecided]
    MODEL -. response .-> API
```

The frontend currently uses local synthetic data and does not call an API. Protected backend routes require a verified token and scope patient-owned queries. Production network topology, operational failure handling, and audit logging remain to be designed.

### Document workflow concept

The sequence below sketches a future request path. The frontend and backend routes exist, but the frontend is not connected to the backend and retrieval or model calls are not implemented.

```mermaid
sequenceDiagram
    actor User
    participant App as Frontend prototype
    participant API as Existing API (not connected)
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

The frontend is built with Next.js, TypeScript, Tailwind CSS, Recharts, and Lucide React. The backend foundation uses Python, FastAPI, SQLAlchemy, and PostgreSQL. AWS services remain future integrations; there is no evidence here of configured S3, OpenSearch, Aurora, RDS, Lambda, ECS, EKS, or any other deployed AWS service.

No AWS region, IAM role, credential method, network policy, or encryption configuration is defined. Record selected services and their operational responsibilities when they are implemented; do not treat this section as a deployment inventory.

## AI, embeddings, and retrieval

No foundation model or embedding model identifiers, inference calls, prompt templates, token limits, retries, or response validation are present. It is not possible to confirm whether future inference or embedding generation will use Bedrock or another provider.

There is no chunking policy, embedding dimension, vector index, similarity metric, metadata filter, retrieval access control, or source attribution implementation. Retrieval-augmented generation (RAG), citations, and grounded responses are not available capabilities at this stage.

## Data and document lifecycle

The backend includes PostgreSQL configuration, SQLAlchemy relationships, async sessions, and an initial Alembic migration. Live PostgreSQL connectivity has not yet been verified. See [backend/README.md](backend/README.md) for migration and local setup commands.

The document metadata and upload workflow endpoints exist, but the local storage adapter does not store bytes or issue an upload URL. Malware scanning, OCR, background processing, production object storage, and retention operations remain future work.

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
├── backend/         # FastAPI foundation; see backend/README.md
├── frontend/
│   ├── app/          # App Router pages and global styles
│   ├── components/   # Shared UI, layout, and chart components
│   ├── lib/          # Synthetic data and utilities
│   ├── types/
│   └── package.json
├── LICENSE
└── README.md
```

The backend contains user, document, chat, and insights modules, with storage and identity provider seams for future production integrations.

## Local setup

### Frontend prototype

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. The prototype includes the landing page, mock login and registration screens, dashboard, medical record library, scripted assistant, health insights, profile, and settings. It does not connect to an API or store submitted form data or uploaded files.

From `frontend/`, verify the prototype with:

```bash
npm run lint
npm run typecheck
npm run build
```

The frontend uses the Node.js version supported by Next.js 15 (Node.js 18.18 or later). The lockfile pins the resolved dependency tree.

## Configuration and developer commands

Frontend dependencies and scripts are declared in `frontend/package.json`. `frontend/.env.example` reserves a public API base URL for a future backend connection; the current prototype does not read it or make API requests. Never put server secrets in `NEXT_PUBLIC_*` variables.

Backend setup and commands are documented in [backend/README.md](backend/README.md). Backend settings are independent of frontend environment variables; keep real secrets in the untracked backend `.env` or a deployment secrets manager. Never commit access keys, tokens, private keys, or health data.

## Security and privacy

The frontend prototype does not implement authentication or authorization and is not connected to the backend. Protected backend routes require a verified token, but the repository does not demonstrate encryption, audit logging, backups, monitoring, incident response, or data retention. Fictional sample content is not evidence that health information is protected or that the system meets HIPAA or another regulatory requirement. Compliance depends on the implemented system, operating practices, contracts, and applicable jurisdiction.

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

Docker and Docker Compose define a local API and PostgreSQL environment. There are no CI/CD workflows, infrastructure-as-code files, Kubernetes manifests, or deployment runbooks. No production target or AWS topology is configured.

When deployment is implemented, document the reviewed infrastructure, IAM policies, network boundaries, secrets source, health checks, logs and metrics, alerting, backup and restore process, and recovery steps.

## Roadmap

These are suggested next steps after the backend foundation:

1. Install the pinned backend dependencies and run the API, migrations, and tests in a local environment.
2. Verify the PostgreSQL migration and API integration against the Compose database.
3. Connect frontend flows after aligning the UI with the documented API contracts.
4. Implement private document storage and upload confirmation using the storage interface.
5. Add reviewed infrastructure, observability, backup and restore, and deployment procedures.
6. Complete privacy, security, and regulatory reviews before handling real health data.

### Roadmap timeline

This is a dependency-oriented view of the suggested sequence, with no dates or delivery commitments implied.

```mermaid
gantt
    title Suggested implementation sequence (undated)
    dateFormat X
    axisFormat %s
    section Backend validation
    Run API and migration checks  :a1, 0, 1
    Verify Compose database       :a2, after a1, 1
    section Product integration
    Connect frontend to API       :b1, after a2, 2
    Add private document storage  :b2, after a2, 2
    section Operations
    Review security and privacy   :c1, after b1, 1
    Add deployment and recovery   :c2, after b2, 1
```

## Contributing

Contribution and review workflows have not been established yet. For documentation changes, keep the scope focused, verify claims against tracked files, and update the project status table when repository capabilities change. Before proposing an implementation, describe its setup, configuration, and security implications. Include appropriate tests and security review with future application changes.

## License

This project is distributed under the [MIT License](LICENSE).

---


 
