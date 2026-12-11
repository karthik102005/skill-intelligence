# Verification evidence

## Journeys exercised

- Learner registration, competency/assessment retrieval, server-graded assessment submission, recommendations, learner analytics, and integration status.
- Learner assessment and quiz UIs do not expose answer keys before submission.
- Document extraction validation, AI-provider-disabled behavior, and duplicate/unknown answer rejection.
- Workspace builds, tests, and TypeScript checks.

## Latest verification

| Command or check | Result | Evidence |
| --- | --- | --- |
| `npm run build` | PASS | TypeScript check and Vite production build completed; 70 modules transformed. |
| `npm test` | PASS | Web: 2 files / 2 tests; mobile: 2 suites / 2 tests; shared: 1 file / 3 tests. |
| `npm run typecheck` | PASS | Web, mobile, contracts, validation, and shared packages. |
| `mvn -f backend\pom.xml test` | PASS | 10 tests; 0 failures, 0 errors, 0 skipped. |
| Authenticated runtime smoke against isolated H2 | PASS | Health returned 200; learner registered; 13 competencies, 1 assessment, 3 recommendations; assessment attempt and analytics succeeded; both integrations reported `SAMPLE_ONLY`. |
| `git diff --check` | PASS | No whitespace errors. |

Earlier test-first checks exposed empty framework/assessment endpoints, acceptance of duplicate answers, and AI readiness incorrectly inferred from credentials alone. Seed data and validation/readiness changes were followed by passing backend tests. The original complete RED command output was not retained, so no verbatim RED excerpts are claimed here.

## Known gaps

- PostgreSQL schema compatibility, deployment, and real-device execution remain unverified. Use a clean, disposable PostgreSQL database before testing migrations; do not enable Flyway against an uninspected existing schema.
- No approved AI provider, OCR, live iGOT/NSSTA connection, or initial admin provisioning procedure is configured.
