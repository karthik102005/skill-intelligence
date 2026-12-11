// Sample data for demo screens. These are illustrative catalogue items, not live records.

export const COMPETENCY_AREAS = [
  'Statistical Methods',
  'Survey Operations',
  'Economic Statistics',
  'Data Engineering & Standards',
  'Governance',
];

export const COURSES = [
  { id: 'ts-13', title: 'Applied Time Series & Seasonal Adjustment', area: 'Statistical Methods', level: 'Intermediate', duration: '4h 30m', modules: 6, tags: ['Time Series', 'X-13ARIMA'], gap: 22, status: 'Published', questions: 18, enrolled: 46, summary: 'Decompose monthly indicators, apply calendar adjustment and validate seasonal factors.' },
  { id: 'sdmx-1', title: 'SDMX Metadata & Open Data Exchange', area: 'Data Engineering & Standards', level: 'Foundational', duration: '2h 45m', modules: 4, tags: ['SDMX', 'Dissemination'], gap: 22, status: 'Published', questions: 12, enrolled: 31, summary: 'Structure data flows, code lists and metadata for national and international exchange.' },
  { id: 'cpi-2', title: 'Consumer Price Index & Weighting', area: 'Economic Statistics', level: 'Intermediate', duration: '3h 15m', modules: 5, tags: ['Index Theory', 'Price Stats'], gap: 18, status: 'Published', questions: 15, enrolled: 28, summary: 'Laspeyres and chain-linked indices, basket weights and item substitution.' },
  { id: 'ss-4', title: 'Stratified Multi-Stage Sampling Design', area: 'Survey Operations', level: 'Advanced', duration: '5h 00m', modules: 7, tags: ['Sampling', 'FSU'], gap: 0, status: 'Published', questions: 24, enrolled: 52, summary: 'Design sub-strata, allocate samples and compute multipliers for large-scale surveys.' },
  { id: 'gov-1', title: 'Official Data Governance & Ethics', area: 'Governance', level: 'Foundational', duration: '1h 50m', modules: 3, tags: ['Confidentiality', 'Ethics'], gap: 0, status: 'Published', questions: 10, enrolled: 64, summary: 'Fundamental Principles of Official Statistics, confidentiality and release protocols.' },
  { id: 'dv-3', title: 'Data Validation & Editing Rules', area: 'Data Engineering & Standards', level: 'Intermediate', duration: '2h 30m', modules: 4, tags: ['Validation', 'Editing'], gap: 0, status: 'Draft', questions: 0, enrolled: 0, summary: 'Write consistency checks, outlier rules and imputation flags for survey microdata.' },
  { id: 'na-2', title: 'National Accounts Compilation Basics', area: 'Economic Statistics', level: 'Foundational', duration: '3h 40m', modules: 5, tags: ['GDP', 'SNA 2008'], gap: 0, status: 'Draft', questions: 6, enrolled: 0, summary: 'Production, income and expenditure approaches with base-year revision practice.' },
  { id: 'sae-1', title: 'Small Area Estimation Techniques', area: 'Statistical Methods', level: 'Advanced', duration: '4h 10m', modules: 6, tags: ['SAE', 'Modelling'], gap: 0, status: 'Published', questions: 14, enrolled: 19, summary: 'Model-based district estimates using auxiliary data and Fay-Herriot models.' },
];

export const FRAMEWORKS = [
  {
    id: 'sso-b',
    role: 'Statistical Officer • Track B',
    learners: 64,
    competencies: [
      { name: 'Survey Sampling & Design', area: 'Survey Operations', target: 85, avg: 81, courses: 2, questions: 24 },
      { name: 'Time Series & Seasonal Adjustment', area: 'Statistical Methods', target: 80, avg: 61, courses: 1, questions: 18 },
      { name: 'SDMX & Open Data Dissemination', area: 'Data Engineering & Standards', target: 85, avg: 66, courses: 1, questions: 12 },
      { name: 'Index Number & Price Statistics', area: 'Economic Statistics', target: 80, avg: 64, courses: 1, questions: 15 },
      { name: 'Official Data Governance & Ethics', area: 'Governance', target: 80, avg: 84, courses: 1, questions: 10 },
    ],
  },
  {
    id: 'jso-a',
    role: 'Junior Statistical Officer • Track A',
    learners: 112,
    competencies: [
      { name: 'Field Survey Operations', area: 'Survey Operations', target: 75, avg: 72, courses: 2, questions: 20 },
      { name: 'Data Validation & Editing', area: 'Data Engineering & Standards', target: 75, avg: 58, courses: 1, questions: 0 },
      { name: 'Descriptive Statistics', area: 'Statistical Methods', target: 80, avg: 77, courses: 1, questions: 16 },
      { name: 'Official Data Governance & Ethics', area: 'Governance', target: 80, avg: 79, courses: 1, questions: 10 },
    ],
  },
  {
    id: 'dd-c',
    role: 'Deputy Director • Track C',
    learners: 23,
    competencies: [
      { name: 'National Accounts Compilation', area: 'Economic Statistics', target: 85, avg: 70, courses: 1, questions: 6 },
      { name: 'Small Area Estimation', area: 'Statistical Methods', target: 80, avg: 62, courses: 1, questions: 14 },
      { name: 'Statistical Quality Frameworks', area: 'Governance', target: 85, avg: 80, courses: 0, questions: 0 },
    ],
  },
];

export const LEARNERS = [
  { name: 'Ananya Sharma', division: 'National Sample Survey Division', role: 'Senior Statistical Officer', score: 78, gaps: 3, course: 'Applied Time Series & Seasonal Adjustment', progress: 35, last: '2 days ago', status: 'on-track' },
  { name: 'Vikram Rao', division: 'Price Statistics Division', role: 'Statistical Officer', score: 64, gaps: 4, course: 'Consumer Price Index & Weighting', progress: 10, last: '3 weeks ago', status: 'inactive' },
  { name: 'Meera Iyer', division: 'Data Informatics & Innovation', role: 'Senior Statistical Officer', score: 86, gaps: 1, course: 'SDMX Metadata & Open Data Exchange', progress: 80, last: 'Today', status: 'on-track' },
  { name: 'Arjun Mehta', division: 'National Accounts Division', role: 'Junior Statistical Officer', score: 58, gaps: 5, course: 'National Accounts Compilation Basics', progress: 0, last: '5 days ago', status: 'needs-support' },
  { name: 'Fatima Khan', division: 'Social Statistics Division', role: 'Statistical Officer', score: 72, gaps: 2, course: 'Data Validation & Editing Rules', progress: 45, last: 'Yesterday', status: 'on-track' },
  { name: 'Suresh Pillai', division: 'Field Operations Division', role: 'Junior Statistical Officer', score: 61, gaps: 4, course: 'Stratified Multi-Stage Sampling Design', progress: 20, last: '1 week ago', status: 'needs-support' },
  { name: 'Kavya Reddy', division: 'Economic Statistics Division', role: 'Deputy Director', score: 81, gaps: 2, course: 'Small Area Estimation Techniques', progress: 60, last: '3 days ago', status: 'on-track' },
];
