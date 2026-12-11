INSERT INTO competency_categories (code, name, description, display_order, illustrative) VALUES
    ('STATISTICAL', 'Statistical Methods', 'Illustrative statistical methods and domain competencies.', 1, TRUE),
    ('TECHNICAL', 'Data & Technology', 'Illustrative tools and technical competencies.', 2, TRUE),
    ('DIGITAL_GOVERNANCE', 'Digital Governance', 'Illustrative privacy, security, and digital governance competencies.', 3, TRUE),
    ('BEHAVIOURAL', 'Professional Practice', 'Illustrative behavioural and management competencies.', 4, TRUE);

INSERT INTO competencies (category_id, code, name, description, default_target_level, illustrative, active) VALUES
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'SURVEY_DESIGN', 'Survey Design', 'Design fit-for-purpose surveys, instruments, and field procedures.', 4, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'SAMPLING', 'Sampling', 'Apply sampling frames, designs, estimation, and variance concepts.', 4, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'NATIONAL_ACCOUNTS', 'National Accounts', 'Understand core concepts and data sources used in national accounts.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'PRICE_STATISTICS', 'Price Statistics', 'Understand price collection, index construction, and quality checks.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'LABOUR_STATISTICS', 'Labour Statistics', 'Interpret labour statistics concepts, sources, and indicators.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'DATA_QUALITY', 'Data Quality', 'Assess completeness, accuracy, consistency, and timeliness of data.', 4, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'SQL', 'SQL', 'Query and validate structured data using SQL.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'PYTHON', 'Python', 'Use Python for reproducible data processing and analysis.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'DATA_VISUALIZATION', 'Data Visualization', 'Select and communicate statistical results through clear visualizations.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'DIGITAL_GOVERNANCE'), 'DATA_PRIVACY', 'Data Privacy', 'Apply data minimization and privacy-aware handling practices.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'DIGITAL_GOVERNANCE'), 'CYBERSECURITY', 'Cybersecurity', 'Recognize common security risks and follow safe information practices.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'BEHAVIOURAL'), 'COMMUNICATION', 'Communication', 'Communicate statistical findings clearly to varied audiences.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'BEHAVIOURAL'), 'PROJECT_MANAGEMENT', 'Project Management', 'Plan and monitor work, dependencies, and delivery risks.', 3, TRUE, TRUE);

INSERT INTO assessments (code, title, description, version, active) VALUES
    ('CORE_DIAGNOSTIC', 'Statistical Skills Diagnostic', 'Illustrative starter assessment. Scores are provisional and are not an official competency determination.', 1, TRUE);

INSERT INTO assessment_questions (assessment_id, competency_id, stem, options_json, correct_option_index, explanation, difficulty_level, display_order) VALUES
    ((SELECT id FROM assessments WHERE code = 'CORE_DIAGNOSTIC'),
     (SELECT id FROM competencies WHERE code = 'SURVEY_DESIGN'),
     'When planning a survey, what should be clarified before selecting the collection mode?',
     '["The research objectives and target population","The colour palette for the final report","The software license renewal date"]',
     0, 'Objectives and the target population shape the frame, instrument, and collection design.', 2, 1),
    ((SELECT id FROM assessments WHERE code = 'CORE_DIAGNOSTIC'),
     (SELECT id FROM competencies WHERE code = 'SAMPLING'),
     'What is the main purpose of a sampling frame?',
     '["To identify the units from which a sample can be selected","To store only the final published tables","To replace the need for non-response follow-up"]',
     0, 'A sampling frame provides the operational list or representation of eligible units.', 2, 2),
    ((SELECT id FROM assessments WHERE code = 'CORE_DIAGNOSTIC'),
     (SELECT id FROM competencies WHERE code = 'DATA_QUALITY'),
     'Which practice best supports detecting inconsistent values during data preparation?',
     '["Apply documented validation rules and review flagged records","Remove all records with unusual values without review","Publish the first extract without checks"]',
     0, 'Documented validation and review help identify issues without silently discarding valid observations.', 2, 3);

INSERT INTO courses (code, title, summary, provider, level, duration_minutes, delivery_mode, catalogue_source, external_url, module_count, status, illustrative) VALUES
    ('SAMPLE-SURVEY-DESIGN', 'Survey Design Foundations (Sample)', 'Illustrative learning material covering objectives, populations, instruments, and collection planning.', 'Skill Intelligence Sample Catalogue', 'Foundational', 90, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 3, 'PUBLISHED', TRUE),
    ('SAMPLE-DATA-QUALITY', 'Practical Data Quality Checks (Sample)', 'Illustrative exercises for validation rules, consistency checks, and documenting quality findings.', 'Skill Intelligence Sample Catalogue', 'Intermediate', 120, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 4, 'PUBLISHED', TRUE),
    ('SAMPLE-SQL-VALIDATION', 'SQL for Statistical Data Validation (Sample)', 'Illustrative SQL patterns for profiling and validating structured statistical data.', 'Skill Intelligence Sample Catalogue', 'Foundational', 150, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 4, 'PUBLISHED', TRUE);

INSERT INTO course_competencies (course_id, competency_id, relevance_weight) VALUES
    ((SELECT id FROM courses WHERE code = 'SAMPLE-SURVEY-DESIGN'), (SELECT id FROM competencies WHERE code = 'SURVEY_DESIGN'), 1.00),
    ((SELECT id FROM courses WHERE code = 'SAMPLE-SURVEY-DESIGN'), (SELECT id FROM competencies WHERE code = 'SAMPLING'), 0.75),
    ((SELECT id FROM courses WHERE code = 'SAMPLE-DATA-QUALITY'), (SELECT id FROM competencies WHERE code = 'DATA_QUALITY'), 1.00),
    ((SELECT id FROM courses WHERE code = 'SAMPLE-DATA-QUALITY'), (SELECT id FROM competencies WHERE code = 'SURVEY_DESIGN'), 0.35),
    ((SELECT id FROM courses WHERE code = 'SAMPLE-SQL-VALIDATION'), (SELECT id FROM competencies WHERE code = 'SQL'), 1.00),
    ((SELECT id FROM courses WHERE code = 'SAMPLE-SQL-VALIDATION'), (SELECT id FROM competencies WHERE code = 'DATA_QUALITY'), 0.55);
