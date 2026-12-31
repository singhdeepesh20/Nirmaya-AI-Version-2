# Niramaya AI backend

FastAPI modular monolith foundation for local development. PostgreSQL is the relational source of
truth. File bytes are intended for private object storage, never PostgreSQL. This project is an
engineering foundation; it is not a deployed healthcare service or a claim of regulatory compliance.

## Architecture and request flow

```mermaid
flowchart LR
    Browser[Next.js browser] -->|HTTP /api/v1| API[FastAPI routes and schemas]
    API --> Auth[Identity adapter]
    API --> Service[Capability services]
    Service --> Repo[Repositories]
    Repo --> DB[(PostgreSQL)]
    Service --> Storage[Storage interface]
    Storage -. future .-> S3[Private S3]
    Auth -. production .-> Cognito[Amazon Cognito]
    Service -. future .-> AI[Extraction, assistant, insights]
```

```mermaid
sequenceDiagram
    actor Patient
    participant Web as Next.js
    participant Route as FastAPI route
    participant Identity as Identity dependency
    participant Service as Service
    participant Repo as Repository
    participant DB as PostgreSQL
    Patient->>Web: Start action
    Web->>Route: Request with bearer token
    Route->>Route: Validate request schema
    Route->>Identity: Verify token signature, issuer, audience/client, expiry
    Identity->>DB: Resolve verified subject to internal user
    Route->>Service: Pass validated input and current user
    Service->>Repo: Apply business operation with user scope
    Repo->>DB: Parameterized SQLAlchemy query
    DB-->>Route: Persisted result
    Route-->>Web: Response schema and request ID
```

Routes own HTTP details; schemas validate data; services apply business rules; repositories run
database operations; the database layer defines mappings, constraints, and session lifecycle;
integrations isolate external services. A small health endpoint needs no service or repository.
Async SQLAlchemy is used consistently because database and future provider calls wait on I/O; async
does not make CPU-bound work faster.

## Data model

```mermaid
erDiagram
    USERS ||--o{ DOCUMENTS : owns
    USERS ||--o{ CONVERSATIONS : owns
    CONVERSATIONS ||--o{ MESSAGES : contains
    USERS ||--o{ MESSAGES : authors
    USERS ||--o{ MEDICAL_RECORDS : owns
    DOCUMENTS ||--o{ MEDICAL_RECORDS : sources
    USERS {
        uuid id PK
        string cognito_sub UK
        string email
        string full_name
        timestamptz created_at
        timestamptz updated_at
    }
    DOCUMENTS {
        uuid id PK
        uuid user_id FK
        string storage_key UK
        string upload_status
        string document_category
        int file_size
    }
    CONVERSATIONS {
        uuid id PK
        uuid user_id FK
        string title
    }
    MESSAGES {
        uuid id PK
        uuid conversation_id FK
        uuid user_id FK
        string role
        text content
    }
    MEDICAL_RECORDS {
        uuid id PK
        uuid user_id FK
        uuid document_id FK
        string parameter_name
        decimal parameter_value
        string unit
        string reference_range
        timestamptz recorded_at
    }
```

Medical observations use one row per measurement (a normalized structure) so values, units, dates,
and reference ranges can be queried and indexed. `parameter_value` uses `NUMERIC(18,6)`; `text_value`
covers qualitative results. Flexible JSON would preserve arbitrary extractor output more easily but
makes validation and consistent numeric querying harder. Keep original extraction payloads in a
future versioned provenance design if needed. Composite foreign keys prevent a medical record or
message from pairing one user's ID with another user's parent resource. No vector extension is used.

## Local setup

### Docker Compose

From the repository root:

```bash
docker compose up -d db
docker compose build backend
docker compose run --rm backend alembic upgrade head
docker compose up backend
```

PostgreSQL is exposed on port 5432 and the API on port 8000. Copy the root `.env.example` to `.env`
to configure Compose. Set `DATABASE_URL` to the `postgresql+asyncpg` Supabase URL to use Supabase;
Compose still starts its local database service, but the API and migration command connect to the
URL you supplied. Compose defaults are local-only convenience values and must never be reused in
production. Local database data is stored in the `postgres_data` volume. To discard that local
database, run `docker compose down -v`.

### Python directly

Python 3.11+ is supported. From `backend/`:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e ".[dev]"
cp .env.example .env
```

Set `DATABASE_URL` to a running PostgreSQL database, then run:

```bash
alembic upgrade head
uvicorn app.main:app --reload
```

Check `http://localhost:8000/health`. Swagger UI is at `/api/v1/docs`; ReDoc is at `/api/v1/redoc`.
`/health` checks process responsiveness only. PostgreSQL and integrations are not probed there.

Environment configuration is validated with Pydantic Settings. PostgreSQL URLs use the
`postgresql+asyncpg://` driver form; it works for local PostgreSQL, RDS PostgreSQL, and compatible
Supabase PostgreSQL endpoints. Copy the URL from Supabase Dashboard → Connect, use direct or
session-pooler mode as appropriate for your network, and replace the scheme with
`postgresql+asyncpg://`. Add `?ssl=require` to require TLS with asyncpg. URL-encode special
characters in credentials. Never commit `.env`.

## Authentication

All user and product APIs require a bearer token. In local development, set a random
`DEV_TOKEN_SECRET` (at least 32 characters), then mint a short-lived synthetic token:

```bash
export DEV_TOKEN_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
python scripts/mint_dev_token.py --subject local-patient-1 --email patient@example.invalid
```

Pass the printed value as `Authorization: Bearer <token>`. A valid signed token's stable `sub` is
mapped to an internal user row. Never use this HS256 mode in production. Production requires
`APP_ENV=production`, `AUTH_MODE=cognito`, `COGNITO_REGION`, `COGNITO_USER_POOL_ID`, and
`COGNITO_CLIENT_ID`; access token signature, issuer, client ID, token use, and expiration are
checked. Cognito account creation and login flows are outside this backend phase.

## API reference

Base path: `/api/v1`. UUIDs are used for resource IDs. Protected endpoints do not accept a client
user ID as identity. A missing resource and a resource owned by someone else both return 404.

| Method and path | Purpose |
| --- | --- |
| `GET /users/me` | Read verified caller's profile |
| `POST /documents` | Create metadata and return upload workflow; 202 does not mean file uploaded |
| `GET /documents?offset=0&limit=20&category=lab&sort=newest` | List only caller's documents |
| `GET /documents/{document_id}` | Read owned document metadata |
| `POST /documents/{document_id}/confirm-upload` | Mark uploaded only after storage adapter confirmation |
| `DELETE /documents/{document_id}` | Soft-delete metadata and request storage deletion |
| `POST /chat` | Store user and mock assistant messages; optional `conversation_id` |
| `GET /chat/conversations?offset=0&limit=20` | List caller's conversations |
| `GET /chat/conversations/{conversation_id}` | Read owned conversation and messages |
| `GET /insights` | Return available-record empty state or non-measurement availability message |

Document upload is intentionally pending until a storage adapter can issue a presigned URL. The
local mock never says bytes were stored; confirmation returns a conflict. The planned production
flow is create metadata → obtain a private presigned URL → browser uploads directly to S3 → backend
confirms object existence → status changes to `uploaded`. This keeps large files off the API server.
Deletion records a request and hides metadata. Production S3 deletion, retries, retention, and
orphan cleanup need an operational lifecycle implementation.

Errors use `{ "error": { "code", "message", "request_id" } }`. Validation errors return 422;
database failures return a generic 503. Request logs contain request ID, method, path, status, and
duration only. Application logs capture operational events, error logs support debugging, and audit
logs must separately record durable security-sensitive actions. No audit-log system is implemented.

## Tests and quality

```bash
pytest
ruff check app tests migrations
```

Tests use isolated in-memory SQLite for API/repository behavior and a temporary SQLite database for
the Alembic migration smoke test. Production and local application configuration remain PostgreSQL
with asyncpg. For a real PostgreSQL integration pass, run Compose and use a dedicated test database;
never point tests at production data.

## Security and remaining production work

Implemented: validated schemas, signed-token verification, explicit CORS origins, user-scoped
queries, composite ownership constraints, parameterized SQLAlchemy operations, request IDs, generic
database errors, and no health-content logging. Upload size is checked at metadata creation; a
future byte upload path must enforce actual content length, MIME/signature validation, malware
scanning, and private object access.

Before real healthcare use, add reviewed TLS/network policy, KMS-backed encryption and key
management, secrets-manager integration, durable audit logs, rate limits, malware scanning, tested
retention/deletion and backup recovery, monitoring/alerts, incident response, access reviews, and
legal/privacy/regulatory assessment. These controls do not by themselves establish HIPAA or other
compliance. AWS Textract, Bedrock, CloudWatch, and vector search are not connected. Vector retrieval
will remain behind a dedicated future adapter; pgvector is not used.
