# Skill Intelligence

Skill Intelligence is a React/Vite web app, Expo Android companion, and Spring Boot modular-monolith backend for competency assessments, explainable learning recommendations, and progress tracking. The bundled framework and course data are synthetic, illustrative samples and are not official MoSPI standards or live training-catalogue content.

## Workspaces

| Workspace | Location | Purpose |
| --- | --- | --- |
| Web | `apps/web` | Public landing page, learner workspace, trainer/admin management and analytics |
| Android | `apps/mobile` | Native learner journey using Expo, React Navigation, and SecureStore |
| Backend | `backend` | Spring Boot REST API, authentication, persistence, document extraction, quizzes and analytics |
| Contracts | `packages/contracts` | Shared TypeScript API DTOs |
| Validation | `packages/validation` | Shared Zod request validation |
| Shared | `packages/shared` | Typed API client and platform-neutral utilities |

## Local development

Prerequisites: Node.js/npm, Java 21, Maven, and (for persistent local use) PostgreSQL. Install dependencies from the repository root:

```powershell
npm install
```

Run the backend tests against the isolated H2 test database:

```powershell
npm run test:backend
```

Run the web and Android apps in separate terminals:

```powershell
npm run dev:web
npm run dev:mobile
```

Web defaults to `http://localhost:5173`; the API defaults to `http://localhost:8080`. `VITE_API_BASE_URL` can override the web API URL. Android Emulator defaults to `http://10.0.2.2:8080`; set `EXPO_PUBLIC_API_BASE_URL` or update the app's connection setting for a physical device. A physical phone needs a backend address reachable on its network; no LAN address is assumed.

## Google sign-in setup

Google sign-in is optional until OAuth clients are configured. Create a Google Cloud OAuth project and a **Web application** client. Add the web origins where the app runs (for local development, `http://localhost:5173`) to its authorized JavaScript origins.

Configure these environment variables in the corresponding app processes:

| Variable | Used by | Purpose |
| --- | --- | --- |
| `GOOGLE_CLIENT_IDS` | Backend | Comma-separated allowed ID-token audiences; include the Web client ID |
| `GOOGLE_HOSTED_DOMAIN` | Backend, optional | Restricts sign-in to a verified Google Workspace domain |
| `VITE_GOOGLE_CLIENT_ID` | Web | Enables the Google sign-in button |
| `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` | Android | Enables native Google sign-in; use the Web client ID |
| `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` | iOS, optional | iOS OAuth client ID; needed for iOS sign-in |

Client IDs are public identifiers, not client secrets. Keep server secrets out of the web and mobile app. With `GOOGLE_HOSTED_DOMAIN` unset, any Google account with a verified email may sign in; when set, the backend validates the ID token's hosted-domain claim and email domain. New Google accounts are created as learners, while existing account roles are preserved.

For Android, also create an **Android** OAuth client using package `in.gov.mospi.skillintelligence` and the SHA-1 fingerprint of the app's signing certificate. A native development build is required; Google sign-in cannot run in Expo Go. With `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` set, build and launch the development client:

```powershell
npm run android --workspace @skill-intelligence/mobile
npm run dev:mobile
```

Changing the OAuth client IDs or native config requires rebuilding the development client. Without the mobile client ID, the app continues to show email/password sign-in and the Google button is replaced with a configuration note.

## Optional local Ollama question generation

Question generation is off by default. It can use a model served by Ollama on the backend machine; uploaded text is sent to that loopback service only and is not sent to a hosted AI provider. Install Ollama and pull the default configured model, `qwen3.5:4b` (about 3.3–4.0 GB):

```powershell
irm https://ollama.com/install.ps1 | iex
ollama run qwen3.5:4b
```

Keep Ollama running, then start the backend with these settings in its process environment:

```powershell
$env:AI_ENABLED = 'true'
$env:AI_PROVIDER = 'ollama'
$env:AI_MODEL = 'qwen3.5:4b'
$env:OLLAMA_BASE_URL = 'http://127.0.0.1:11434'
mvn -f backend\pom.xml spring-boot:run
```

For normal development, start the backend with Maven after setting the same variables. The backend rejects non-loopback Ollama URLs. Upload PDF, DOCX, PPTX, TXT, or SRT/VTT transcript/caption files in **Learning materials**, create a draft quiz, and request draft questions from the extracted material. Review generated questions and their quoted source evidence in **Question review** before approval and publication. Scanned PDFs without extractable text and raw video files are not supported. Generation can take longer than the default 180 second timeout; set `AI_TIMEOUT_SECONDS` to suit the local machine and model. Use models compatible with Ollama's JSON schema output mode.

Build and verify:

```powershell
npm run build
npm test
npm run typecheck
npm run test:backend
```

`npm test` runs the web, mobile, and shared-package test suites. `npm run typecheck` checks the web, mobile, and shared TypeScript packages.

## Database setup

Database migrations are owned by Flyway. `V1` creates the schema, `V2` inserts starter illustrative content, and `V3` expands the sample statistical framework and course catalogue. Flyway is disabled by default in `application.yml`; Hibernate is configured to validate, not create, the schema.

Before enabling Flyway against a configured database, inspect the target URL/schema and migration state. Provide `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` through the local environment or secret manager, then explicitly set `FLYWAY_ENABLED=true` only for a database whose schema state is understood. Do not paste credentials into source control or chat. The repository's automated backend tests use H2 and do not verify a PostgreSQL connection.

## Implemented product flows

- Learners register/sign in, manage a profile, view an illustrative competency framework, submit a server-graded assessment, review gaps, receive explainable course recommendations, track course modules, and attempt published quizzes.
- Trainers/admins can manage competencies and role targets, create assessments and questions, create courses, upload PDF/DOCX/PPTX and text or subtitle transcripts, author or review question drafts, publish courses/quizzes, and view aggregate analytics.
- Document extraction checks PDF and Office file signatures and enforces size/page/text limits. Uploads are stored outside the web root using generated names.
- Local Ollama question generation is available when explicitly enabled; uploaded text is sent only to the configured loopback service. Generated questions require trainer review.
- iGOT Karmayogi and NSSTA adapters expose sample catalogue records and readiness requirements only. They are not live integrations.

See [architecture](docs/architecture.md), [workflow/API notes](docs/workflows.md), and [development and operations](docs/development.md) for security boundaries, scoring, setup, and known limitations.

## Current limitations

- No clean, disposable PostgreSQL instance was used for schema-compatibility verification. Tests and the authenticated runtime smoke journey used isolated H2; inspect any existing database before enabling Flyway.
- An initial ADMIN/TRAINER account must be provisioned through an approved operational process. Public registration only creates LEARNER accounts.
- There is no live email delivery, hosted AI provider, iGOT Karmayogi, or NSSTA integration. Ollama is optional and must be installed and configured locally.
- Google OAuth requires client IDs and Google Cloud Console configuration supplied by the deployment owner; the feature is not end-to-end verifiable until configured.
- OCR for scanned PDFs, deployment manifests, release signing, and production deployment are not configured.
- The illustrative proficiency thresholds and seeded content are examples; organizations must review and configure their actual framework and learning catalogue.
