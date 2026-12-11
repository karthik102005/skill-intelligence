# Workflows and API

All application APIs use `/api/v1`. OpenAPI documentation is available at `/v3/api-docs` and Swagger UI at `/swagger-ui.html` when the backend is running.

## Learner journey

1. `POST /auth/register` or `POST /auth/login` creates an authenticated session. Browser clients receive an HttpOnly cookie; mobile clients receive a bearer token.
2. `GET` and `PUT /profile` read and update the signed-in employee's profile.
3. `GET /competencies` returns the illustrative framework; `GET /competencies/gaps` returns learner-specific evidence, current/target levels, gap size, and next actions.
4. `GET /assessments` and `GET /assessments/{id}` return active assessments without correct-option indexes. `POST /assessments/{id}/attempts` accepts exactly one answer per question and grades on the server. Attempt results are limited to the owner or an authorized trainer/admin.
5. `GET /recommendations` returns published courses ranked with explicit reasons. Completed courses are excluded by default. `GET /courses`, `POST /courses/{id}/path`, and `PUT /courses/{id}/progress` provide catalogue and progress workflows.
6. `GET /quizzes` and `GET /quizzes/{id}` expose published quizzes without answer keys. `POST /quizzes/{id}/attempts` grades on the server; explanations and correct answers appear only in the result. Attempts are limited by the quiz setting and result access is owner-checked.
7. `GET /analytics/learner` returns the learner's own aggregate and recent assessment/quiz history.

## Competencies and scoring

The bundled framework is synthetic and illustrative. Proficiency levels currently use these configurable-at-code/default thresholds: Awareness 0–24, Basic 25–49, Working Knowledge 50–69, Proficient 70–84, Advanced 85–100. The current-target default is stored with each competency and may be overridden by a role/competency target.

Assessment-only evidence is provisional and uses the assessment score directly. When a validated quiz score exists, the current calculation is:

```text
combined_score = assessment_score * assessment_weight
               + validated_evidence_score * evidence_weight
```

Default weights are 0.70 and 0.30 and are set by `SCORING_ASSESSMENT_WEIGHT` and `SCORING_EVIDENCE_WEIGHT`. The current proficiency gap is `max(0, target_level - current_level)`. These are product defaults, not approved policy; administrators should review before operational use.

## Recommendations

The backend ranks published catalogue courses using competency gap severity, mapping relevance, learner proficiency vs. course level, prerequisite completion, and in-path progress. It returns the score, course, prerequisite status, targeted competencies, and human-readable reasons. Rankings are deterministic and do not claim AI personalization.

## Trainer/admin workflows

- `POST`, `PUT /admin/competencies`, and `PUT /admin/competencies/role-targets` manage framework entries and role targets.
- `POST /admin/assessments` and `POST /admin/assessments/{id}/questions` author versioned diagnostics.
- `/admin/courses` supports draft creation and status changes.
- `/admin/materials` supports restricted upload, extraction metadata, and extracted-text review.
- `/admin/quizzes` supports draft creation and question authoring. `/admin/quizzes/{id}/generate-drafts` is intentionally disabled while no approved provider adapter exists.
- `/admin/question-drafts` supports editing, approval/rejection, and review state. Only approved questions can be included when a quiz is published.
- `GET /admin/analytics` returns aggregate participation, gaps, course use, and review counts. Personal learner records are not included.

## Documents, AI, and integrations

PDF and DOCX uploads are checked by file signature, then constrained by configured bytes, PDF page count, and extracted-character limits. Scanned/empty PDFs are retained with `SCANNED_OR_EMPTY` status; OCR is not provided. Uploads and extracted content are only available through trainer/admin endpoints.

AI question generation returns a clear unavailable/configuration-required response. The repository has an interface and validation path but no approved provider adapter, network call, or secret handling implementation. No uploaded text is sent externally. Draft approval remains a human action even if a provider is added later.

`GET /integrations/status` reports the adapter mode and requirements; `GET /integrations/samples` returns explicitly illustrative records. Both iGOT Karmayogi and NSSTA report `SAMPLE_ONLY` and `liveIntegration: false`. Live operation requires official documentation, approved credentials/scopes, sandbox onboarding, organizational approval, and data-sharing rules.
