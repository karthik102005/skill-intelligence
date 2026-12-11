# Development and operations

## Environment

| Variable | Purpose | Default / note |
| --- | --- | --- |
| `SERVER_PORT` | Backend HTTP port | `8080` |
| `DB_URL` | PostgreSQL JDBC URL | Local development default points to `localhost:5432/skill_intelligence` |
| `DB_USERNAME`, `DB_PASSWORD` | Database credentials | Empty by default; supply through a local secret mechanism |
| `FLYWAY_ENABLED` | Apply migrations at startup | `false`; inspect target DB/schema before explicitly enabling |
| `CORS_ALLOWED_ORIGINS` | Allowed browser origins | Local Vite origins |
| `COOKIE_SECURE` | Set secure cookie attribute | `false` locally; use `true` behind HTTPS |
| `SESSION_TTL_MINUTES` | Session lifetime | `480` |
| `TOKEN_SECRET` | Session token hashing secret | Development-only placeholder; replace through secret management |
| `UPLOAD_DIR` | Private uploaded document directory | `./uploads`; keep outside the web root |
| `MAX_UPLOAD_BYTES` | Upload byte limit | `10485760` |
| `MAX_PDF_PAGES` | PDF page limit | `100` |
| `MAX_EXTRACTED_CHARS` | Extracted text limit | `120000` |
| `SCORING_ASSESSMENT_WEIGHT`, `SCORING_EVIDENCE_WEIGHT` | Combined score weights | `0.70`, `0.30` |
| `AI_ENABLED` | Enable local question generation | `false`; must be explicitly set to `true` |
| `AI_PROVIDER` | Question-generation provider | `disabled`; set to `ollama` to use Ollama |
| `AI_MODEL` | Installed Ollama model tag | `qwen3.5:4b` |
| `OLLAMA_BASE_URL` | Ollama API endpoint | `http://127.0.0.1:11434`; only loopback HTTP URLs are accepted |
| `AI_TIMEOUT_SECONDS` | Local model request timeout | `180` |
| `AI_MAX_QUESTIONS`, `AI_MAX_INPUT_CHARS` | Generation limits | `15` questions, `30000` source characters |
| `VITE_API_BASE_URL` | Web API base URL | Empty means same-origin |
| `EXPO_PUBLIC_API_BASE_URL` | Mobile API base URL | Android Emulator `http://10.0.2.2:8080`; physical-device URL must be configured by the developer |

Question generation is disabled by default. To enable it, install Ollama on the backend host, pull the configured model (for example, `ollama run qwen3.5:4b`), and explicitly set `AI_ENABLED=true` and `AI_PROVIDER=ollama`. Material text is sent only to the configured loopback Ollama service. The adapter requires JSON schema output and accepts only questions with four distinct options and source evidence found in the extracted text. Generated items remain pending trainer review. Supported sources are PDF, DOCX, PPTX, TXT, and SRT/VTT transcript or caption files; raw video and scanned-document OCR are not supported.

## Commands

From the repository root:

```powershell
npm install
npm run dev:web
npm run dev:mobile
npm run build
npm test
npm run typecheck
npm run test:backend
```

The backend tests and the local authenticated runtime smoke journey use isolated H2 with Flyway. They do not prove PostgreSQL schema compatibility, database privileges, or deployment storage. Verify against a clean, disposable PostgreSQL database before relying on an existing schema.

## Local PostgreSQL startup

Only configure and migrate a database you own and have inspected. Provide credentials through environment variables rather than source files. Verify the database name/schema and existing Flyway history before setting `FLYWAY_ENABLED=true`. Do not use Hibernate `create`/`create-drop`, drop shared schemas, or alter an already-applied migration. `V2` is an incremental seed migration; preserve both migrations once applied.

## Admin provisioning

Registration is learner-only, and no default administrator credentials are included. Before any trainer/admin workflow can be used, an authorized deployment operator must define and document a secure initial-role provisioning procedure. Do not assign trainer/admin roles through public registration.

## Known gaps before production

- Obtain and verify an approved, clean PostgreSQL environment; review the migration and backup/restore strategy before pointing the application at an existing database.
- Establish secure initial admin provisioning and operational account recovery.
- Review model quality, local resource use, concurrency/rate controls, and data-handling policy before enabling Ollama for trainers.
- Obtain official iGOT/NSSTA API documentation, authorization, sandbox access, scopes, data-sharing approval, and support arrangements before live integration.
- Configure production HTTPS, secure cookies, exact CORS origins, managed secrets, private upload storage, monitoring, retention, privacy, and incident-response policy.
- Configure Android signing and test an APK/AAB on target devices. No release artifact or production deployment is produced by these instructions.
