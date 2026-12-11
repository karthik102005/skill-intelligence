CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(32) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE auth_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(128) NOT NULL UNIQUE,
    client_type VARCHAR(32) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    revoked_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_auth_sessions_user_id ON auth_sessions(user_id);

CREATE TABLE employee_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    official_email VARCHAR(255) NOT NULL,
    department VARCHAR(150),
    designation VARCHAR(150),
    job_role VARCHAR(150),
    work_domain VARCHAR(150),
    education VARCHAR(150),
    years_experience INTEGER,
    self_declared_skills_json TEXT NOT NULL DEFAULT '[]',
    previous_training TEXT,
    learning_goal TEXT,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE competency_categories (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(64) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    display_order INTEGER NOT NULL DEFAULT 0,
    illustrative BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE competencies (
    id BIGSERIAL PRIMARY KEY,
    category_id BIGINT NOT NULL REFERENCES competency_categories(id) ON DELETE CASCADE,
    code VARCHAR(64) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    default_target_level INTEGER NOT NULL DEFAULT 3,
    illustrative BOOLEAN NOT NULL DEFAULT TRUE,
    active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE role_competency_targets (
    id BIGSERIAL PRIMARY KEY,
    job_role VARCHAR(150) NOT NULL,
    competency_id BIGINT NOT NULL REFERENCES competencies(id) ON DELETE CASCADE,
    target_level INTEGER NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (job_role, competency_id)
);

CREATE TABLE assessments (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(64) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    version INTEGER NOT NULL DEFAULT 1,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE assessment_questions (
    id BIGSERIAL PRIMARY KEY,
    assessment_id BIGINT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    competency_id BIGINT NOT NULL REFERENCES competencies(id) ON DELETE CASCADE,
    stem TEXT NOT NULL,
    options_json TEXT NOT NULL,
    correct_option_index INTEGER NOT NULL,
    explanation TEXT,
    difficulty_level INTEGER NOT NULL DEFAULT 3,
    display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE assessment_attempts (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    assessment_id BIGINT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    assessment_version INTEGER NOT NULL,
    overall_score NUMERIC(5,2) NOT NULL,
    submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_assessment_attempts_user ON assessment_attempts(user_id);

CREATE TABLE assessment_responses (
    id BIGSERIAL PRIMARY KEY,
    attempt_id BIGINT NOT NULL REFERENCES assessment_attempts(id) ON DELETE CASCADE,
    question_id BIGINT NOT NULL REFERENCES assessment_questions(id) ON DELETE CASCADE,
    selected_option_index INTEGER NOT NULL,
    correct BOOLEAN NOT NULL,
    score_awarded NUMERIC(5,2) NOT NULL
);

CREATE TABLE competency_evidence (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    competency_id BIGINT NOT NULL REFERENCES competencies(id) ON DELETE CASCADE,
    latest_assessment_score NUMERIC(5,2) NOT NULL DEFAULT 0,
    validated_evidence_score NUMERIC(5,2),
    combined_score NUMERIC(5,2) NOT NULL DEFAULT 0,
    current_level INTEGER NOT NULL DEFAULT 1,
    target_level INTEGER NOT NULL DEFAULT 3,
    gap_levels INTEGER NOT NULL DEFAULT 0,
    provisional BOOLEAN NOT NULL DEFAULT TRUE,
    evidence_source VARCHAR(120) NOT NULL DEFAULT 'ASSESSMENT_ONLY',
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, competency_id)
);

CREATE TABLE courses (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(64) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    summary TEXT,
    provider VARCHAR(150) NOT NULL,
    level VARCHAR(32) NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 60,
    delivery_mode VARCHAR(64) NOT NULL DEFAULT 'Self-paced online',
    catalogue_source VARCHAR(64) NOT NULL DEFAULT 'SAMPLE_CATALOGUE',
    external_url VARCHAR(500),
    module_count INTEGER NOT NULL DEFAULT 1,
    status VARCHAR(32) NOT NULL DEFAULT 'DRAFT',
    illustrative BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE course_competencies (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    competency_id BIGINT NOT NULL REFERENCES competencies(id) ON DELETE CASCADE,
    relevance_weight NUMERIC(4,2) NOT NULL DEFAULT 1.00,
    UNIQUE (course_id, competency_id)
);

CREATE TABLE course_prerequisites (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    prerequisite_course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE (course_id, prerequisite_course_id)
);

CREATE TABLE learner_course_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    in_path BOOLEAN NOT NULL DEFAULT FALSE,
    completed_modules_json TEXT NOT NULL DEFAULT '[]',
    progress_percent INTEGER NOT NULL DEFAULT 0,
    completed_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, course_id)
);

CREATE TABLE learning_materials (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    storage_name VARCHAR(255) NOT NULL UNIQUE,
    content_type VARCHAR(150) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    page_count INTEGER NOT NULL DEFAULT 0,
    extracted_char_count INTEGER NOT NULL DEFAULT 0,
    extracted_text TEXT,
    processing_status VARCHAR(32) NOT NULL,
    access_policy VARCHAR(64) NOT NULL DEFAULT 'TRAINER_ONLY',
    uploaded_by BIGINT NOT NULL REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quizzes (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id) ON DELETE SET NULL,
    competency_id BIGINT REFERENCES competencies(id) ON DELETE SET NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    version INTEGER NOT NULL DEFAULT 1,
    status VARCHAR(32) NOT NULL DEFAULT 'DRAFT',
    max_attempts INTEGER NOT NULL DEFAULT 3,
    pass_threshold_percent INTEGER NOT NULL DEFAULT 70,
    created_by BIGINT REFERENCES users(id),
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE question_drafts (
    id BIGSERIAL PRIMARY KEY,
    material_id BIGINT REFERENCES learning_materials(id) ON DELETE SET NULL,
    quiz_id BIGINT REFERENCES quizzes(id) ON DELETE CASCADE,
    competency_id BIGINT REFERENCES competencies(id) ON DELETE SET NULL,
    stem TEXT NOT NULL,
    options_json TEXT NOT NULL,
    correct_option_index INTEGER NOT NULL,
    explanation TEXT,
    source_evidence TEXT,
    provider_name VARCHAR(64),
    model_name VARCHAR(120),
    review_status VARCHAR(32) NOT NULL DEFAULT 'PENDING_REVIEW',
    reviewed_by BIGINT REFERENCES users(id),
    reviewed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quiz_attempts (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    quiz_version INTEGER NOT NULL,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score_percent NUMERIC(5,2) NOT NULL,
    passed BOOLEAN NOT NULL,
    total_questions INTEGER NOT NULL,
    correct_count INTEGER NOT NULL,
    snapshot_json TEXT NOT NULL,
    submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quiz_responses (
    id BIGSERIAL PRIMARY KEY,
    attempt_id BIGINT NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    question_id BIGINT NOT NULL REFERENCES question_drafts(id) ON DELETE CASCADE,
    selected_option_index INTEGER NOT NULL,
    correct BOOLEAN NOT NULL
);

CREATE TABLE audit_events (
    id BIGSERIAL PRIMARY KEY,
    actor_user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(80) NOT NULL,
    resource_type VARCHAR(80) NOT NULL,
    resource_id VARCHAR(80),
    summary VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
