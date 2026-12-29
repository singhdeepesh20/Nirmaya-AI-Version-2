# Niramaya AI 2.0 Requirements

**Status:** Reviewed; open details explicitly deferred
**Scope:** Product requirements for the planned platform; Phase 1 establishes the local development foundation only.

## Product purpose

Niramaya AI helps a patient organize and understand their own medical records. It will support secure document management, extraction of structured information, retrieval grounded in the patient's records, explanations, and comparisons over time. The platform must present AI output as informational support, preserve links to its source records, and not replace a qualified clinician.

## Users and assumptions

### Initial user

- **Patient:** owns a private account and manages their own health documents and derived information.

### Assumptions for this draft

- The first product workflow is for an individual patient, not a provider organization or clinic.
- A user's records are private to that user unless a future, explicit sharing feature is approved.
- The system stores document metadata and extracted/derived information in PostgreSQL. Raw document bytes will live in a dedicated file-storage service once that is selected; they will not be stored in PostgreSQL.
- Authentication, authorization, and patient-level isolation are required before any real patient data is used. The exact identity provider is undecided and AWS Cognito is outside Phase 1.
- Supported document formats, upload limits, regions, retention periods, and regulatory obligations have not yet been selected.
- AI explanations are educational and must not diagnose, prescribe, or imply certainty beyond the source evidence.

## Functional requirements

### Accounts and access

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | A patient can create an account, sign in, sign out, and recover access through a secure identity flow. | Must |
| FR-02 | The system associates each document, medical record, lab result, conversation, and message with its owning patient. | Must |
| FR-03 | Every read, update, or delete operation checks that the authenticated patient owns the requested data. A user cannot access another patient's data by changing an identifier. | Must |
| FR-04 | The system supports account and data deletion according to a documented retention and deletion policy. | Must; policy to be decided |

### Medical documents and records

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-05 | A patient can upload a supported medical document and see its processing state. | Must |
| FR-06 | The system validates file type and size, records document metadata, and rejects unsupported or unsafe uploads with a clear reason. | Must |
| FR-07 | The system extracts useful text and structured medical information from an accepted document, while retaining provenance to the source document and relevant location when available. | Must |
| FR-08 | A patient can browse, view, and delete their documents and extracted records. | Must |
| FR-09 | The system can represent lab results with a test name, value, unit, reference range when available, observation date, and source document. Missing or ambiguous fields remain marked as such rather than silently invented. | Must |
| FR-10 | The system reports processing failures and allows a safe retry where supported, without creating duplicate records. | Should |

### Understanding and retrieval

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-11 | A patient can ask a question about their own records and receive a response based on authorized, relevant source material. | Must |
| FR-12 | Responses identify the source documents or record excerpts used, and distinguish extracted facts from generated explanation. | Must |
| FR-13 | The assistant communicates uncertainty, missing context, and conflicting source information instead of presenting unsupported conclusions as facts. | Must |
| FR-14 | The assistant does not diagnose conditions, prescribe or change treatment, or claim that an emergency is safe to ignore. It directs urgent concerns to appropriate professional or emergency care. | Must |
| FR-15 | A patient can review their conversation history; each conversation and message remains private to its owner. | Must |
| FR-16 | A patient can compare selected medical results or records across dates, with units and source context shown where available. | Should |
| FR-17 | The system can provide summaries and health insights grounded in the patient's records and clearly labeled as AI-generated informational content. | Should |

### Phase 1 foundation

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-18 | The repository documents requirements, architecture, database design, and reproducible local setup. | Must |
| FR-19 | The local application has one Next.js frontend, one FastAPI backend, and one PostgreSQL database, organized as a modular monolith. | Must |
| FR-20 | The backend exposes a health endpoint and can verify its configured PostgreSQL connection. | Must |
| FR-21 | The frontend can make a local request to the backend using a separately configured public API base URL. | Must |
| FR-22 | The foundation includes basic backend tests for the implemented health and configuration behavior. | Must |
| FR-23 | Phase 1 does not provision or integrate AWS services. | Must |

## Non-functional requirements

### Security and privacy

- **NFR-01 Data isolation:** enforce patient ownership in backend query and service boundaries, not only in the user interface. Design the schema so every patient-owned entity has an ownership path that can be checked.
- **NFR-02 Secret handling:** keep credentials out of source control; use separate frontend and backend environment configuration, placeholder-only `.env.example` files, and ignore real `.env` files.
- **NFR-03 Data minimization:** do not store passwords or raw medical document bytes in PostgreSQL. Avoid logging document contents, prompts containing health information, or unnecessary personal identifiers.
- **NFR-04 Safe development:** use synthetic or public sample data only; never use real patient records in development or tests.
- **NFR-05 Protection in transit and at rest:** production deployment must use encrypted transport and storage, with key management and access controls defined before real patient information is accepted.
- **NFR-06 Auditability:** security-sensitive access and changes should be auditable without copying sensitive content into logs. Exact audit scope and retention remain to be decided.
- **NFR-07 Compliance:** no compliance certification or legal conclusion is implied by this project. Before launch, determine applicable jurisdictions and obligations and complete qualified privacy/security review.

### Reliability and data quality

- **NFR-08 Integrity:** use database constraints and transactions for ownership, relationships, and state changes; use versioned migrations for schema evolution.
- **NFR-09 Provenance:** extracted facts and AI responses should retain source references sufficient for a patient or reviewer to inspect the underlying information.
- **NFR-10 Failure handling:** report validation and processing failures clearly, avoid partial states that appear successful, and make retries idempotent where possible.
- **NFR-11 Backup and recovery:** production operations must define and exercise backup, restore, and recovery procedures before real patient data is accepted.

### Usability and accessibility

- **NFR-12 Clarity:** use plain language for upload states, errors, extracted values, and AI explanations; visually distinguish source facts from generated interpretation.
- **NFR-13 Accessibility:** target WCAG 2.2 AA for core patient workflows, including keyboard use, labels, contrast, and assistive technology support.
- **NFR-14 Responsive use:** core workflows should work on common mobile and desktop screen sizes.

### Maintainability and operations

- **NFR-15 Modular monolith:** keep one deployable backend with explicit modules and separation between API routes, business logic, persistence models, schemas, and integrations.
- **NFR-16 Reproducible setup:** document supported runtime versions, environment setup, commands to run each component, and expected local verification results.
- **NFR-17 Quality checks:** maintain automated tests for core behavior and run formatting, linting, and type checks when those tools are introduced.
- **NFR-18 Observability:** provide operational health and error visibility while excluding sensitive health content from telemetry.
- **NFR-19 Performance:** keep interactive API responses responsive under the initial expected workload; establish numeric latency and throughput targets after product usage assumptions are known.
- **NFR-20 Availability and scale:** select production availability, recovery, and capacity targets before deployment; do not add distributed infrastructure before workload evidence requires it.

## Out of scope for Phase 1

- AWS service integration or cloud deployment.
- Real patient data, clinical decision support, diagnosis, or treatment recommendations.
- Provider/clinician accounts, organization tenancy, or record sharing.
- A production authentication provider, unless separately approved as a Phase 1 requirement.
- Final decisions on supported file formats, file limits, retention periods, target jurisdictions, service-level objectives, or AI/model provider.

## Open product decisions for review

The user approved the draft defaults with “ok”. The decisions below are accepted as initial direction where a default was stated; details without a selected value remain deferred:

1. **Authentication in Phase 1:** Defer account/login implementation; AWS Cognito remains out of scope. Define the ownership boundary so a future identity integration can provide the authenticated patient identity.
2. **User model:** Initial product is for individual patient accounts, without clinician, caregiver, or organization access.
3. **Sharing:** Records are private to the owning patient; sharing is out of initial scope.
4. **Initial upload scope:** Supported formats and maximum file size are deferred until the upload workflow is scoped.
5. **AI scope and safety:** The assistant may explain and summarize records, but must not diagnose or recommend treatment.
6. **Launch geography:** Deferred. Privacy and regulatory requirements require a selected target market before launch planning.

## Acceptance criteria for Task 1

- Product purpose, user assumptions, functional requirements, non-functional requirements, and Phase 1 boundaries are documented.
- Open decisions are reviewed and resolved or explicitly deferred before architecture decisions depend on them.
