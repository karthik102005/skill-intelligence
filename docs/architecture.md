# Architecture

Skill Intelligence is a modular monolith. Web and Android clients use the same `/api/v1` backend; shared TypeScript packages contain DTO contracts, validation schemas, and a platform-neutral API client. React Native uses native components and does not import web DOM or Bootstrap components.

## Backend modules

| Module | Responsibility |
| --- | --- |
| `auth` | Learner registration, login/logout, revocable sessions, role-aware user administration |
| `profile` | Employee profile CRUD and completion percentage |
| `competency` | Illustrative framework, role targets, evidence, scoring, proficiency gaps |
| `assessment` | Versioned diagnostics, server-side grading, owned attempt results |
| `course` | Catalogue, competency mappings, prerequisites, learning-path progress |
| `recommendation` | Deterministic ranking and reasons derived from current gaps and course state |
| `material` | Restricted PDF/DOCX/PPTX/text extraction and provider-independent question generation interface |
| `quiz` | Draft/review/publish workflow, learner-safe payloads, server-side quiz grading |
| `analytics` | Learner history and role-restricted aggregate analytics |
| `integration` | iGOT Karmayogi and NSSTA sample adapters and readiness metadata |

Controllers expose DTOs rather than JPA entities. Identity comes from the authenticated backend principal; protected routes do not accept a client-selected learner ID. Admin and trainer endpoints require the corresponding role on the server. Public registration always creates a learner.

## Clients

- `apps/web`: Vite/React route-based UI, HttpOnly cookie session for browsers, CSRF token handling, role-protected learner and admin routes.
- `apps/mobile`: Expo/React Native learner journey, React Navigation, bearer session token stored using Expo SecureStore, configurable backend base URL.
- `packages/contracts`, `packages/validation`, and `packages/shared`: common DTOs, Zod schemas, and typed HTTP behavior. Backend validation and authorization remain authoritative.

## Persistence

Flyway owns schema creation and changes. `V1__init_schema.sql` creates the normalized MVP tables; `V2__seed_illustrative_framework_and_learning.sql` adds only synthetic sample framework, diagnostic, and course data. `ddl-auto` is `validate`; schema creation by Hibernate is not enabled. The backend test profile uses an isolated H2 database and applies migrations there.

Uploaded file bytes are saved in the configured private upload directory under a generated UUID name. The database stores metadata and extracted text. The upload directory must be mounted outside any public static-file root and protected with appropriate operating-system access controls.

## Auth/session notes

Web sessions are set in HttpOnly, SameSite=Lax cookies; mobile receives a bearer token. Logout revokes the persisted session. CSRF protection applies to cookie-authenticated mutations. The local `COOKIE_SECURE` setting is false for HTTP development and must be true behind HTTPS in production. CORS origins should be explicitly set for deployed web clients.

No bootstrap admin identity is seeded. An approved operations procedure must provision the first ADMIN/TRAINER account; public registration must not be used to assign elevated roles.

## Operational boundaries

- No external AI calls are implemented. Provider/key environment values alone do not enable generation or change the health status to configured.
- iGOT Karmayogi and NSSTA adapters are local sample/readiness adapters only.
- PostgreSQL schema compatibility and production deployment have not been verified; tests and local runtime smoke checks use isolated H2.
