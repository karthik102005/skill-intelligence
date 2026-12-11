UPDATE competencies
SET name = 'Data Quality',
    description = 'Apply data quality dimensions and frameworks to assess completeness, accuracy, consistency, timeliness, and fitness for use.'
WHERE code = 'DATA_QUALITY';

INSERT INTO competencies (category_id, code, name, description, default_target_level, illustrative, active) VALUES
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'AGRICULTURAL_STATISTICS', 'Agricultural Statistics', 'Produce and interpret agricultural statistics, including crop, livestock, and related indicators.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'INDUSTRIAL_STATISTICS', 'Industrial Statistics', 'Understand industrial data sources, classifications, indices, and quality checks.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'SDG_INDICATORS', 'SDG Indicators', 'Interpret and compile Sustainable Development Goal indicators using documented metadata.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'STATISTICAL'), 'METADATA_STANDARDS', 'Metadata Standards', 'Document statistical concepts, processes, quality, and dissemination using metadata standards.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'R', 'R', 'Use R for reproducible statistical analysis and data visualization.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'STATA', 'Stata', 'Use Stata for statistical data management, analysis, and reproducible reporting.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'SPSS', 'SPSS', 'Use SPSS for statistical data preparation and analysis.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'SAS', 'SAS', 'Use SAS for statistical data processing, analysis, and reporting.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'GIS', 'GIS', 'Use geographic information systems for spatial data management and statistical analysis.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'AI_ML', 'Artificial Intelligence and Machine Learning', 'Assess and apply appropriate AI and machine-learning methods to statistical use cases.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'CLOUD_COMPUTING', 'Cloud Computing', 'Use cloud computing concepts for secure, scalable statistical data workflows.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'APIS', 'APIs and Interoperability', 'Use APIs and interoperable data exchange patterns for statistical systems.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'TECHNICAL'), 'OPEN_DATA', 'Open Data', 'Prepare and disseminate statistical data with appropriate open-data metadata and safeguards.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'DIGITAL_GOVERNANCE'), 'DIGITAL_SIGNATURES', 'Digital Signatures', 'Use and validate digital signatures in approved government workflows.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'DIGITAL_GOVERNANCE'), 'GOVERNMENT_CLOUD', 'Government Cloud', 'Apply government-cloud usage, access, and data-handling requirements.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'DIGITAL_GOVERNANCE'), 'DIGITAL_PUBLIC_INFRASTRUCTURE', 'Digital Public Infrastructure', 'Understand digital public infrastructure and its implications for official data services.', 2, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'BEHAVIOURAL'), 'LEADERSHIP', 'Leadership', 'Lead teams and guide delivery of statistical work with clear accountability.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'BEHAVIOURAL'), 'ETHICS', 'Ethics', 'Apply professional ethics, impartiality, confidentiality, and responsible data practices.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'BEHAVIOURAL'), 'DECISION_MAKING', 'Decision Making', 'Make and document evidence-informed decisions under operational constraints.', 3, TRUE, TRUE),
    ((SELECT id FROM competency_categories WHERE code = 'BEHAVIOURAL'), 'CHANGE_MANAGEMENT', 'Change Management', 'Plan and support adoption of new statistical methods, tools, and processes.', 2, TRUE, TRUE);

INSERT INTO courses (code, title, summary, provider, level, duration_minutes, delivery_mode, catalogue_source, external_url, module_count, status, illustrative) VALUES
    ('SAMPLE-OFFICIAL-STATISTICS', 'Official Statistics: Domains and Standards (Sample)', 'Illustrative overview of national accounts, price, labour, agricultural, industrial, SDG, metadata, and data-quality practices.', 'Skill Intelligence Sample Catalogue', 'Foundational', 180, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 5, 'PUBLISHED', TRUE),
    ('SAMPLE-STATISTICAL-TOOLS', 'Statistical Programming and Data Exchange (Sample)', 'Illustrative introduction to Python, R, SQL, statistical packages, APIs, and open-data workflows.', 'Skill Intelligence Sample Catalogue', 'Intermediate', 210, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 6, 'PUBLISHED', TRUE),
    ('SAMPLE-GIS-STATISTICS', 'GIS and Statistical Data Visualization (Sample)', 'Illustrative spatial analysis, visualization, metadata, and dissemination exercises.', 'Skill Intelligence Sample Catalogue', 'Intermediate', 150, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 4, 'PUBLISHED', TRUE),
    ('SAMPLE-AI-CLOUD', 'AI, Machine Learning, and Cloud Fundamentals (Sample)', 'Illustrative responsible AI/ML and cloud concepts for official statistical workflows.', 'Skill Intelligence Sample Catalogue', 'Foundational', 180, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 5, 'PUBLISHED', TRUE),
    ('SAMPLE-DIGITAL-GOVERNANCE', 'Digital Governance and Data Protection (Sample)', 'Illustrative cybersecurity, privacy, digital signatures, government cloud, and DPI practices.', 'Skill Intelligence Sample Catalogue', 'Foundational', 120, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 4, 'PUBLISHED', TRUE),
    ('SAMPLE-PROFESSIONAL-PRACTICE', 'Leadership and Ethical Statistical Practice (Sample)', 'Illustrative leadership, communication, project delivery, ethics, decision-making, and change-management exercises.', 'Skill Intelligence Sample Catalogue', 'Intermediate', 150, 'Self-paced online', 'SAMPLE_CATALOGUE', NULL, 4, 'PUBLISHED', TRUE);

INSERT INTO course_competencies (course_id, competency_id, relevance_weight)
SELECT c.id, co.id, 0.85
FROM courses c
JOIN competencies co ON co.code IN (
    'NATIONAL_ACCOUNTS', 'PRICE_STATISTICS', 'LABOUR_STATISTICS', 'AGRICULTURAL_STATISTICS',
    'INDUSTRIAL_STATISTICS', 'SDG_INDICATORS', 'METADATA_STANDARDS', 'DATA_QUALITY'
)
WHERE c.code = 'SAMPLE-OFFICIAL-STATISTICS';

INSERT INTO course_competencies (course_id, competency_id, relevance_weight)
SELECT c.id, co.id, 0.80
FROM courses c
JOIN competencies co ON co.code IN ('PYTHON', 'R', 'SQL', 'STATA', 'SPSS', 'SAS', 'APIS', 'OPEN_DATA')
WHERE c.code = 'SAMPLE-STATISTICAL-TOOLS';

INSERT INTO course_competencies (course_id, competency_id, relevance_weight)
SELECT c.id, co.id, 0.85
FROM courses c
JOIN competencies co ON co.code IN ('GIS', 'DATA_VISUALIZATION', 'METADATA_STANDARDS', 'OPEN_DATA')
WHERE c.code = 'SAMPLE-GIS-STATISTICS';

INSERT INTO course_competencies (course_id, competency_id, relevance_weight)
SELECT c.id, co.id, 0.80
FROM courses c
JOIN competencies co ON co.code IN ('AI_ML', 'CLOUD_COMPUTING', 'GOVERNMENT_CLOUD', 'APIS')
WHERE c.code = 'SAMPLE-AI-CLOUD';

INSERT INTO course_competencies (course_id, competency_id, relevance_weight)
SELECT c.id, co.id, 0.85
FROM courses c
JOIN competencies co ON co.code IN (
    'CYBERSECURITY', 'DATA_PRIVACY', 'DIGITAL_SIGNATURES', 'GOVERNMENT_CLOUD',
    'DIGITAL_PUBLIC_INFRASTRUCTURE', 'OPEN_DATA'
)
WHERE c.code = 'SAMPLE-DIGITAL-GOVERNANCE';

INSERT INTO course_competencies (course_id, competency_id, relevance_weight)
SELECT c.id, co.id, 0.80
FROM courses c
JOIN competencies co ON co.code IN (
    'LEADERSHIP', 'COMMUNICATION', 'PROJECT_MANAGEMENT', 'ETHICS',
    'DECISION_MAKING', 'CHANGE_MANAGEMENT'
)
WHERE c.code = 'SAMPLE-PROFESSIONAL-PRACTICE';

INSERT INTO role_competency_targets (job_role, competency_id, target_level)
SELECT 'Junior Statistical Officer', id, 2
FROM competencies
WHERE code IN ('SURVEY_DESIGN', 'SAMPLING', 'DATA_QUALITY', 'METADATA_STANDARDS', 'SQL', 'DATA_PRIVACY', 'COMMUNICATION')
  AND NOT EXISTS (
      SELECT 1 FROM role_competency_targets t
      WHERE t.job_role = 'Junior Statistical Officer' AND t.competency_id = competencies.id
  );

INSERT INTO role_competency_targets (job_role, competency_id, target_level)
SELECT 'Statistical Officer', id, 3
FROM competencies
WHERE code IN (
    'SURVEY_DESIGN', 'SAMPLING', 'NATIONAL_ACCOUNTS', 'PRICE_STATISTICS', 'LABOUR_STATISTICS',
    'AGRICULTURAL_STATISTICS', 'INDUSTRIAL_STATISTICS', 'SDG_INDICATORS', 'METADATA_STANDARDS',
    'DATA_QUALITY', 'SQL', 'PYTHON', 'R', 'DATA_VISUALIZATION', 'DATA_PRIVACY', 'CYBERSECURITY',
    'COMMUNICATION', 'PROJECT_MANAGEMENT', 'ETHICS'
)
  AND NOT EXISTS (
      SELECT 1 FROM role_competency_targets t
      WHERE t.job_role = 'Statistical Officer' AND t.competency_id = competencies.id
  );

INSERT INTO role_competency_targets (job_role, competency_id, target_level)
SELECT 'Senior Statistical Officer', id, 4
FROM competencies
WHERE code IN (
    'SURVEY_DESIGN', 'SAMPLING', 'DATA_QUALITY', 'METADATA_STANDARDS', 'DATA_VISUALIZATION',
    'DATA_PRIVACY', 'CYBERSECURITY', 'COMMUNICATION', 'PROJECT_MANAGEMENT', 'LEADERSHIP',
    'ETHICS', 'DECISION_MAKING', 'CHANGE_MANAGEMENT'
)
  AND NOT EXISTS (
      SELECT 1 FROM role_competency_targets t
      WHERE t.job_role = 'Senior Statistical Officer' AND t.competency_id = competencies.id
  );

INSERT INTO role_competency_targets (job_role, competency_id, target_level)
SELECT 'Deputy Director', id, 4
FROM competencies
WHERE code IN (
    'NATIONAL_ACCOUNTS', 'PRICE_STATISTICS', 'LABOUR_STATISTICS', 'AGRICULTURAL_STATISTICS',
    'INDUSTRIAL_STATISTICS', 'SDG_INDICATORS', 'DATA_QUALITY', 'DATA_PRIVACY', 'CYBERSECURITY',
    'COMMUNICATION', 'PROJECT_MANAGEMENT', 'LEADERSHIP', 'ETHICS', 'DECISION_MAKING', 'CHANGE_MANAGEMENT'
)
  AND NOT EXISTS (
      SELECT 1 FROM role_competency_targets t
      WHERE t.job_role = 'Deputy Director' AND t.competency_id = competencies.id
  );
