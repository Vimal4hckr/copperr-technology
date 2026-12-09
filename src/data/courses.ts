import type {
  ClientPartnerLogo,
  Course,
  CourseCategory,
  MethodologyStage,
  ProjectTheme,
  ServiceOffering,
} from '../types/copperr';

export const COMPANY_INFO = {
  name: 'Copperr Technology',
  tagline: 'LEARN • PRACTISE • BUILD • ADVANCE',
  website: 'https://www.copperrtech.com/',
  displayWebsite: 'www.copperrtech.com',
  phone: '+91 97890 50066',
  email: 'info@copperrtech.com',
  adminEmail: 'vimalg454@gmail.com',
  positioning:
    'An IT and non-IT training and technology-skills initiative focused on practical learning and technical skills development for colleges, universities and organisations.',
  intro:
    'Copperr Technology is an IT and non-IT training and technology-skills initiative. Its work focuses on helping learners and organisations approach technical subjects in a structured, understandable and practice-oriented way.',
  vision:
    'To contribute to a learning ecosystem in which students and professionals can build relevant skills, practise consistently and approach new technology with confidence and curiosity.',
  mission: [
    'Plan programmes around institutional requirements.',
    'Deliver technical subjects through demonstrations and practical exercises.',
    'Strengthen analytical thinking and problem solving.',
    'Encourage project-based learning.',
    'Use feedback and assessments to improve training.',
  ],
  values: [
    {
      title: 'Clarity',
      description:
        'Breaking down complex engineering and analytical concepts into structured, understandable sequences.',
    },
    {
      title: 'Practice',
      description:
        'Prioritising active problem solving, live coding demonstrations, and hands-on lab execution over passive theory.',
    },
    {
      title: 'Adaptability',
      description:
        'Tailoring syllabus depth, pacing, and examples to suit institutional cohorts, non-IT learners, and enterprise teams.',
    },
    {
      title: 'Accountability',
      description:
        'Tracking measurable cohort participation, practical checkpoints, and assessment progress throughout every engagement.',
    },
    {
      title: 'Continuous Learning',
      description:
        'Updating technical curricula continuously across AI, cloud engineering, and modern software workflows.',
    },
  ],
} as const;

export const GENERATED_IMAGES = {
  heroStudio: '/src/assets/images/hero_tech_studio_1796804698952.jpg',
  aboutCampus: '/src/assets/images/about_campus_session_1796804699252.jpg',
  corporateWorkshop: '/src/assets/images/corporate_team_workshop_1796804700970.jpg',
  practicalLab: '/src/assets/images/flagship_lab_coding_1796804699662.jpg',
} as const;

export const COURSE_CATEGORIES: CourseCategory[] = [
  'Programming',
  'AI & Machine Learning',
  'Data & Analytics',
  'Full Stack Development',
  'Cloud & DevOps',
  'Other Technology Programmes',
];

export const OFFICIAL_COURSES: Course[] = [
  {
    slug: 'python-programming',
    title: 'Python Programming',
    category: 'Programming',
    shortDescription:
      'Structured foundation in Python syntax, control flow, modular functions, file handling, and object-oriented problem solving for beginners and engineering cohorts.',
    topics: [
      'Core data types, expressions, and control structures',
      'Functions, recursion, modules, and virtual environments',
      'Lists, tuples, sets, dictionaries, and comprehensions',
      'File I/O, exception handling, and CSV/JSON processing',
      'Object-oriented programming principles and clean code structure',
    ],
    outcomes: [
      'Write readable, modular Python scripts for day-to-day automation and logic problems',
      'Debug runtime exceptions and trace program execution systematically',
      'Build command-line utilities backed by persistent structured data files',
    ],
    practicalActivities: [
      'Guided coding drills on conditionals, loops, and string manipulation',
      'Interactive debugging and code-refactoring exercises',
      'File-backed CRUD utility implementation',
    ],
    projectSummary:
      'Python Student Record Manager & Python Expense Tracker with structured file storage and query reporting.',
    isFeatured: true,
    displayOrder: 1,
  },
  {
    slug: 'java-programming',
    title: 'Java Programming',
    category: 'Programming',
    shortDescription:
      'Comprehensive Java programming covering JVM fundamentals, object-oriented architecture, collections, exception handling, and structured console application design.',
    topics: [
      'Java syntax, memory model basics, and control flow',
      'Classes, inheritance, polymorphism, interfaces, and abstraction',
      'Exception hierarchies and defensive input validation',
      'Collections Framework (List, Set, Map) and generics',
      'File streams, serialization, and modular package design',
    ],
    outcomes: [
      'Design cleanly encapsulated object-oriented Java applications',
      'Apply standard collections and iterators for efficient in-memory data handling',
      'Translate real-world domain workflows into maintainable Java classes',
    ],
    practicalActivities: [
      'Object-oriented class modelling workshops',
      'Collections and comparator coding exercises',
      'Multi-class console workflow labs',
    ],
    projectSummary:
      'Java Library Management System supporting catalogue tracking, member lending records, and search queries.',
    isFeatured: true,
    displayOrder: 2,
  },
  {
    slug: 'data-structures-and-algorithms',
    title: 'Data Structures & Algorithms',
    category: 'Programming',
    shortDescription:
      'Problem-solving methodology focused on algorithmic complexity, linear and hierarchical data structures, and technical interview coding patterns.',
    topics: [
      'Time and space complexity analysis (Big-O notation)',
      'Arrays, strings, two-pointer, and sliding window techniques',
      'Linked lists, stacks, queues, and hash tables',
      'Sorting, binary search, recursion, and backtracking',
      'Trees, graphs, traversal strategies, and dynamic programming basics',
    ],
    outcomes: [
      'Evaluate trade-offs between time and memory across candidate algorithms',
      'Decompose unfamiliar coding problems into recognizable algorithmic patterns',
      'Write bug-free implementations under timed technical assessment conditions',
    ],
    practicalActivities: [
      'Step-by-step dry runs and state-trace exercises',
      'Timed algorithmic coding sessions with complexity reviews',
      'Comparative sorting and search benchmarking labs',
    ],
    projectSummary:
      'DSA Search and Sort Visualizer demonstrating step-by-step comparisons, swaps, and complexity behaviour.',
    isFeatured: true,
    displayOrder: 3,
  },
  {
    slug: 'ai-and-machine-learning',
    title: 'AI & Machine Learning',
    category: 'AI & Machine Learning',
    shortDescription:
      'Practical introduction to supervised and unsupervised machine learning workflows, feature preparation, model evaluation, and applied Python tooling.',
    topics: [
      'Foundations of artificial intelligence and ML problem framing',
      'Data cleaning, exploratory analysis, and feature engineering',
      'Regression, classification, decision trees, and ensemble methods',
      'Clustering, dimensionality reduction, and pattern discovery',
      'Cross-validation, error metrics, and overfitting prevention',
    ],
    outcomes: [
      'Prepare real-world datasets for training and validation without data leakage',
      'Select, train, and benchmark baseline machine learning models responsibly',
      'Interpret evaluation metrics including precision, recall, F1, and RMSE',
    ],
    practicalActivities: [
      'Jupyter notebook labs on tabular dataset cleaning and visualization',
      'Comparative model training and hyperparameter tuning exercises',
      'Error analysis and confusion-matrix walkthroughs',
    ],
    projectSummary:
      'AI/ML Dataset Analysis capstone producing cleaned pipelines, comparative baselines, and an insight brief.',
    isFeatured: true,
    displayOrder: 4,
  },
  {
    slug: 'deep-learning',
    title: 'Deep Learning',
    category: 'AI & Machine Learning',
    shortDescription:
      'Neural network architectures, backpropagation mechanics, convolutional and sequence models, and practical training workflows for unstructured data.',
    topics: [
      'Perceptrons, activation functions, loss surfaces, and gradient descent',
      'Multilayer neural networks, regularization, and batch normalization',
      'Convolutional Neural Networks (CNNs) for visual classification tasks',
      'Sequence modelling fundamentals and attention concepts',
      'Training diagnostics, checkpoints, and transfer learning workflows',
    ],
    outcomes: [
      'Construct and train neural architectures using modern deep learning frameworks',
      'Diagnose vanishing gradients, underfitting, and overfitting during training runs',
      'Adapt pre-trained vision and representation models to domain-specific tasks',
    ],
    practicalActivities: [
      'Tensor operations and gradient verification labs',
      'Image classification pipeline using transfer learning',
      'Training curve inspection and regularization experiments',
    ],
    projectSummary:
      'Applied neural network classification prototype with documented validation curves and inference evaluation.',
    isFeatured: false,
    displayOrder: 5,
  },
  {
    slug: 'generative-ai',
    title: 'Generative AI',
    category: 'AI & Machine Learning',
    shortDescription:
      'Applied engineering with large language models, structured prompting, retrieval-augmented generation (RAG), and evaluation of generative workflows.',
    topics: [
      'Large Language Model foundations, tokenization, and context windows',
      'Structured prompt engineering, system constraints, and output schemas',
      'Embeddings, vector similarity search, and RAG architectures',
      'Tool calling, workflow orchestration, and grounding against documents',
      'Safety guardrails, hallucination mitigation, and evaluation criteria',
    ],
    outcomes: [
      'Design grounded Generative AI workflows anchored in verified institutional documents',
      'Implement structured JSON output pipelines and retrieval queries reliably',
      'Evaluate response accuracy, latency, and failure modes systematically',
    ],
    practicalActivities: [
      'Prompt-iteration and structured schema extraction workshops',
      'Document chunking and semantic retrieval lab exercises',
      'End-to-end grounded assistant prototyping',
    ],
    projectSummary:
      'Generative AI FAQ Assistant answering domain questions strictly from curated knowledge documents.',
    isFeatured: true,
    displayOrder: 6,
  },
  {
    slug: 'data-science-with-gen-ai',
    title: 'Data Science with Gen AI',
    category: 'Data & Analytics',
    shortDescription:
      'End-to-end data science workflow combining statistical reasoning, predictive modelling, and Generative AI assistance for rapid exploration and reporting.',
    topics: [
      'Probability, descriptive statistics, and hypothesis testing',
      'Data wrangling, visualization, and exploratory storytelling',
      'Predictive modelling workflows and cross-validated scoring',
      'Using Generative AI responsibly for code scaffolding and insight synthesis',
      'Reproducible notebook engineering and stakeholder reporting',
    ],
    outcomes: [
      'Execute disciplined exploratory and inferential analysis on multi-table datasets',
      'Combine classical ML workflows with Gen AI summarization safely',
      'Communicate quantitative findings clearly to technical and non-technical audiences',
    ],
    practicalActivities: [
      'Statistical EDA labs on messy real-world datasets',
      'Model evaluation and executive summary drafting exercises',
      'Prompt-assisted hypothesis testing workflows',
    ],
    projectSummary:
      'Applied analytical study pairing predictive metrics with automated stakeholder insight briefs.',
    isFeatured: false,
    displayOrder: 7,
  },
  {
    slug: 'data-analyst-with-gen-ai',
    title: 'Data Analyst with Gen AI',
    category: 'Data & Analytics',
    shortDescription:
      'Practical analytics track covering SQL querying, spreadsheet modelling, dashboard design, and Gen AI-assisted data cleaning and narrative reporting.',
    topics: [
      'Relational querying with SQL (joins, aggregations, window functions)',
      'Data preparation, validation, and spreadsheet analytical modelling',
      'KPI definition, chart selection, and clear visual hierarchy',
      'BI dashboard creation and drill-down filtering',
      'Gen AI workflows for formula synthesis and anomaly summaries',
    ],
    outcomes: [
      'Query relational datasets cleanly to answer concrete operational questions',
      'Design uncluttered executive dashboards that surface trends accurately',
      'Validate Gen AI-generated queries and analytical outputs before presentation',
    ],
    practicalActivities: [
      'SQL business-question query sprints',
      'Dataset cleaning and reconciliation exercises',
      'Interactive dashboard layout and critique sessions',
    ],
    projectSummary:
      'Operational metrics dashboard and SQL analytical report built around a structured business dataset.',
    isFeatured: false,
    displayOrder: 8,
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering',
    category: 'Data & Analytics',
    shortDescription:
      'Foundations of reliable data pipelines, ETL/ELT architecture, relational and columnar storage modelling, and batch orchestration.',
    topics: [
      'Data pipeline architecture, ingestion patterns, and schema design',
      'Relational data modelling, normalization, and star schemas',
      'Python and SQL transformation workflows (ETL vs. ELT)',
      'Data quality checks, idempotency, and pipeline logging',
      'Distributed processing concepts and cloud storage layouts',
    ],
    outcomes: [
      'Architect repeatable ingestion and transformation pipelines with clear data contracts',
      'Model analytical warehouse tables for fast, reliable downstream reporting',
      'Implement automated validation checks to catch malformed upstream records',
    ],
    practicalActivities: [
      'Multi-source CSV/JSON-to-relational ingestion labs',
      'Schema normalization and dimensional modelling exercises',
      'Pipeline failure-handling and idempotency drills',
    ],
    projectSummary:
      'Modular batch ETL pipeline transforming raw operational logs into validated analytical tables.',
    isFeatured: false,
    displayOrder: 9,
  },
  {
    slug: 'business-analytics',
    title: 'Business Analytics',
    category: 'Data & Analytics',
    shortDescription:
      'Decision-oriented analytics for IT and non-IT learners, bridging operational KPIs, forecasting basics, and structured business problem solving.',
    topics: [
      'Translating business questions into measurable analytical metrics',
      'Spreadsheet modelling, pivot analysis, and scenario comparison',
      'Trend decomposition, cohort analysis, and variance tracking',
      'Structured visual reporting for management reviews',
      'Case-study interpretation across operations, finance, and services',
    ],
    outcomes: [
      'Frame ambiguous operational challenges as structured analytical inquiries',
      'Build transparent, auditable analytical models in spreadsheets and BI tools',
      'Present concise, evidence-backed recommendations to decision makers',
    ],
    practicalActivities: [
      'Case-study metric tree workshops',
      'Scenario sensitivity modelling labs',
      'Executive presentation and visual critique exercises',
    ],
    projectSummary:
      'Business performance review deck grounded in multi-quarter operational dataset analysis.',
    isFeatured: false,
    displayOrder: 10,
  },
  {
    slug: 'full-stack-development',
    title: 'Full Stack Development',
    category: 'Full Stack Development',
    shortDescription:
      'End-to-end web application engineering covering semantic frontend architecture, component state, REST APIs, database persistence, and deployment.',
    topics: [
      'Semantic HTML5, responsive CSS systems, and modern JavaScript/TypeScript',
      'Component-based frontend architecture, routing, and form validation',
      'Backend API design, request validation, and authentication workflows',
      'Database schema design, queries, and persistent state management',
      'Version control with Git, debugging, and production build workflows',
    ],
    outcomes: [
      'Build responsive, accessible web interfaces backed by structured APIs',
      'Design clean client-server data contracts with proper error handling',
      'Collaborate using structured Git branching and code review workflows',
    ],
    practicalActivities: [
      'Responsive UI layout and accessibility audits',
      'REST API endpoint and validation workshops',
      'Full-stack CRUD integration and state persistence labs',
    ],
    projectSummary:
      'Multi-view full-stack web application featuring user authentication, validated forms, and persistent records.',
    isFeatured: true,
    displayOrder: 11,
  },
  {
    slug: 'cybersecurity-with-ai',
    title: 'Cybersecurity with AI',
    category: 'Other Technology Programmes',
    shortDescription:
      'Core security principles, defensive threat analysis, network and application hygiene, and responsible use of AI in alert triage and log analysis.',
    topics: [
      'Security fundamentals: CIA triad, threat modelling, and attack surfaces',
      'Network traffic concepts, authentication hygiene, and access control',
      'Common web and application vulnerabilities (OWASP principles)',
      'Log inspection, anomaly identification, and incident triage basics',
      'AI-assisted log summarization and defensive security workflows',
    ],
    outcomes: [
      'Identify common configuration and application security weaknesses early',
      'Interpret system and authentication logs to spot anomalous patterns',
      'Apply AI summarization carefully to accelerate defensive triage without blind trust',
    ],
    practicalActivities: [
      'Log parsing and suspicious pattern identification exercises',
      'Secure configuration and input-validation review labs',
      'Threat-modelling tabletop scenarios',
    ],
    projectSummary:
      'Structured security audit checklist and log-triage analysis walkthrough on sample server events.',
    isFeatured: false,
    displayOrder: 12,
  },
  {
    slug: 'devops-with-aws',
    title: 'DevOps with AWS',
    category: 'Cloud & DevOps',
    shortDescription:
      'Cloud infrastructure fundamentals on AWS, Linux administration, containerization, CI/CD automation pipelines, and operational reliability.',
    topics: [
      'Linux CLI essentials, shell scripting, and process management',
      'Core AWS services: IAM, EC2, S3, VPC networking fundamentals',
      'Containerization with Docker and multi-service local orchestration',
      'CI/CD pipeline concepts: automated testing and build delivery',
      'Monitoring, logging, and deployment rollback discipline',
    ],
    outcomes: [
      'Configure foundational cloud compute, storage, and least-privilege IAM policies',
      'Package applications reproducibly into clean container images',
      'Automate build, test, and deployment checks in structured CI pipelines',
    ],
    practicalActivities: [
      'Linux permissions and bash automation labs',
      'Containerizing a multi-tier web service',
      'CI workflow creation and log-inspection drills',
    ],
    projectSummary:
      'Containerized web service paired with an automated CI pipeline and cloud deployment blueprint.',
    isFeatured: false,
    displayOrder: 13,
  },
  {
    slug: 'playwright-with-gen-ai',
    title: 'Playwright with Gen AI',
    category: 'Other Technology Programmes',
    shortDescription:
      'Modern end-to-end browser test automation using Playwright, resilient locator strategies, CI integration, and Gen AI-assisted test authoring.',
    topics: [
      'End-to-end test architecture, Page Object Model, and fixtures',
      'Resilient user-centric locators and auto-waiting assertions',
      'Network interception, API state verification, and cross-browser runs',
      'Trace viewer debugging, screenshots, and CI test reporting',
      'Using Gen AI to scaffold edge-case scenarios and accelerate test maintenance',
    ],
    outcomes: [
      'Author reliable, flake-resistant browser test suites for modern web apps',
      'Diagnose failing tests rapidly using Playwright traces and network logs',
      'Integrate automated regression suites into continuous delivery workflows',
    ],
    practicalActivities: [
      'Cross-browser test authoring and locator refactoring labs',
      'API-mocked edge-case verification drills',
      'Trace analysis and flaky-test remediation workshops',
    ],
    projectSummary:
      'Automated end-to-end regression suite covering authentication, search, and form validation flows.',
    isFeatured: false,
    displayOrder: 14,
  },
];

export const CORE_SERVICES: ServiceOffering[] = [
  {
    number: '01',
    title: 'College & Institutional Training',
    audience: 'Universities, Engineering & Degree Colleges',
    summary:
      'Semester-aligned and intensive campus training programmes tailored to academic calendars, department goals, and student readiness levels.',
    deliverables: [
      'Customised curriculum mapping to institutional requirements',
      'Live instructor-led technical demonstrations and lab sessions',
      'Structured cohort progress tracking and faculty review summaries',
    ],
  },
  {
    number: '02',
    title: 'Corporate & MNC Training',
    audience: 'Enterprise Engineering, Data & QA Teams',
    summary:
      'Focused upskilling and onboarding workshops enabling working teams to adopt AI workflows, cloud tooling, and modern engineering practices.',
    deliverables: [
      'Role-specific training modules across Python, Gen AI, Cloud & QA',
      'Hands-on architecture labs grounded in realistic team scenarios',
      'Pre- and post-training capability assessments',
    ],
  },
  {
    number: '03',
    title: 'Workshops & Seminars',
    audience: 'Academic Departments, Tech Clubs & Organizations',
    summary:
      'High-clarity technical seminars and multi-day hands-on bootcamps designed to demystify emerging technologies and spark practical curiosity.',
    deliverables: [
      'Live coding walkthroughs and interactive Q&A sessions',
      'Guided mini-lab exercises completed during the workshop',
      'Take-home reference guides and next-step practice roadmaps',
    ],
  },
  {
    number: '04',
    title: 'Project-Focused Training',
    audience: 'Student Builders & Practical Lab Cohorts',
    summary:
      'Guided software and AI project execution that moves learners beyond syntax memorisation into designing, debugging, and presenting working systems.',
    deliverables: [
      'Structured problem statements from record managers to Gen AI assistants',
      'Code reviews, edge-case testing, and architecture feedback',
      'Portfolio-ready project documentation and demonstration practice',
    ],
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Understand',
    summary:
      'Establish clear mental models before writing code or solving timed problems.',
    learnerAction:
      'Grasp why a concept exists, where it applies, and how underlying mechanics behave.',
    mentorFocus:
      'Plain-language explanations, visual diagrams, and removing unnecessary jargon.',
  },
  {
    step: '02',
    title: 'Observe',
    summary:
      'Watch live instructor demonstrations of problem breakdown, coding, and debugging.',
    learnerAction:
      'Follow real-time thought processes rather than copying pre-written slides.',
    mentorFocus:
      'Step-by-step live coding, error diagnosis, and alternative approach comparisons.',
  },
  {
    step: '03',
    title: 'Practise',
    summary:
      'Reinforce concepts immediately through structured, mentor-supported lab exercises.',
    learnerAction:
      'Solve graded drills independently and troubleshoot edge cases hands-on.',
    mentorFocus:
      'In-session feedback, debugging hints, and pacing adjustments for the cohort.',
  },
  {
    step: '04',
    title: 'Apply',
    summary:
      'Combine multiple skills to build structured applications and solve realistic engineering scenarios.',
    learnerAction:
      'Design, implement, and test working software modules or analytical pipelines.',
    mentorFocus:
      'Code quality reviews, architecture guidance, and practical project checkpoints.',
  },
  {
    step: '05',
    title: 'Evaluate',
    summary:
      'Measure comprehension through structured assessments and actionable feedback.',
    learnerAction:
      'Review accuracy, speed, and code structure across mock tests and evaluations.',
    mentorFocus:
      'Diagnostic scorecards, targeted revision loops, and continuous training refinement.',
  },
];

export const PROJECT_THEMES: ProjectTheme[] = [
  {
    title: 'Python Student Record Manager',
    track: 'Python Programming',
    description:
      'Menu-driven console application supporting student registration, grade calculation, search filtering, and persistent file storage.',
    skillsApplied: ['File I/O', 'Dictionaries & Lists', 'Input Validation', 'Modular Functions'],
  },
  {
    title: 'Python Expense Tracker',
    track: 'Python Programming',
    description:
      'Personal finance ledger logging categorized expenses, monthly summaries, and CSV/JSON export for clean reporting.',
    skillsApplied: ['Date Handling', 'CSV/JSON Parsing', 'Aggregations', 'Exception Handling'],
  },
  {
    title: 'Java Library Management System',
    track: 'Java Programming',
    description:
      'Object-oriented catalogue and circulation system handling book inventory, member records, issue-return rules, and search.',
    skillsApplied: ['OOP Design', 'Collections Framework', 'Interfaces', 'Clean Package Structure'],
  },
  {
    title: 'DSA Search & Sort Visualizer',
    track: 'Data Structures & Algorithms',
    description:
      'Interactive step-by-step visualization illustrating comparisons, swaps, and asymptotic behaviour across classic algorithms.',
    skillsApplied: ['Algorithmic Tracing', 'State Stepping', 'Complexity Analysis', 'UI Logic'],
  },
  {
    title: 'AI / ML Dataset Analysis',
    track: 'AI & Machine Learning',
    description:
      'End-to-end exploratory analysis, data cleaning, feature preparation, and baseline model comparison on real tabular datasets.',
    skillsApplied: ['Data Cleaning', 'Feature Engineering', 'Model Evaluation', 'Insight Reporting'],
  },
  {
    title: 'Generative AI FAQ Assistant',
    track: 'Generative AI',
    description:
      'Grounded question-answering prototype retrieving relevant reference passages to generate concise, source-anchored responses.',
    skillsApplied: ['Prompt Design', 'Document Retrieval', 'Grounding Checks', 'Structured Outputs'],
  },
];

export const INSTITUTIONAL_PARTNER_SECTORS = [
  {
    sector: 'Engineering & Technology Institutes',
    scope: 'B.E. / B.Tech cohorts across CSE, IT, ECE & allied branches',
    engagement: 'Structured programming, DSA, AI, and project-focused tracks',
  },
  {
    sector: 'Arts, Science & Management Colleges',
    scope: 'B.Sc., BCA, MCA & MBA cohorts including non-IT backgrounds',
    engagement: 'Foundational Python, Business Analytics, Data Analyst & career readiness',
  },
  {
    sector: 'Autonomous & Deemed Universities',
    scope: 'Department-wide skill initiatives & credit-aligned workshops',
    engagement: 'Structured technical tracks, project bootcamps & faculty-aligned reviews',
  },
  {
    sector: 'Corporate & MNC Engineering Teams',
    scope: 'Software, Data & QA professionals across delivery units',
    engagement: 'Generative AI, AWS DevOps, Playwright automation & applied ML upskilling',
  },
];

export const SUB_VENDOR_CLIENTS: ClientPartnerLogo[] = [
  {
    id: 'kumaraguru-college-of-technology',
    name: 'Kumaraguru College of Technology',
    group: 'sub_vendor_client',
    logoFileName: 'kumaraguru-college-of-technology.png',
    assetPath: '/src/assets/logos/clients/kumaraguru-college-of-technology.png',
  },
  {
    id: 'sri-krishna-institutions',
    name: 'Sri Krishna Institutions',
    group: 'sub_vendor_client',
    logoFileName: 'sri-krishna-institutions.webp',
    assetPath: '/src/assets/logos/clients/sri-krishna-institutions.webp',
  },
  {
    id: 'psg-institutions',
    name: 'PSG Institutions',
    group: 'sub_vendor_client',
    logoFileName: 'psg-institutions.png',
    assetPath: '/src/assets/logos/clients/psg-institutions.png',
  },
  {
    id: 'karunya-institute-of-technology-and-sciences',
    name: 'Karunya Institute of Technology and Sciences',
    group: 'sub_vendor_client',
    logoFileName: 'karunya-institute-of-technology-and-sciences.svg',
    assetPath: '/src/assets/logos/clients/karunya-institute-of-technology-and-sciences.svg',
  },
  {
    id: 'coimbatore-institute-of-technology',
    name: 'Coimbatore Institute of Technology',
    group: 'sub_vendor_client',
    logoFileName: 'coimbatore-institute-of-technology.png',
    assetPath: '/src/assets/logos/clients/coimbatore-institute-of-technology.png',
  },
  {
    id: 'amrita-vishwa-vidyapeetham',
    name: 'Amrita Vishwa Vidyapeetham',
    group: 'sub_vendor_client',
    logoFileName: 'amrita-vishwa-vidyapeetham.svg',
    assetPath: '/src/assets/logos/clients/amrita-vishwa-vidyapeetham.svg',
  },
  {
    id: 'karpagam-academy-of-higher-education',
    name: 'Karpagam Academy of Higher Education',
    group: 'sub_vendor_client',
    logoFileName: 'karpagam-academy-of-higher-education.png',
    assetPath: '/src/assets/logos/clients/karpagam-academy-of-higher-education.png',
  },
  {
    id: 'avinashilingam-institute',
    name: 'Avinashilingam Institute',
    group: 'sub_vendor_client',
    logoFileName: 'avinashilingam-institute.jpg',
    assetPath: '/src/assets/logos/clients/avinashilingam-institute.jpg',
  },
  {
    id: 'bharathiar-university',
    name: 'Bharathiar University',
    group: 'sub_vendor_client',
    logoFileName: 'bharathiar-university.png',
    assetPath: '/src/assets/logos/clients/bharathiar-university.png',
  },
  {
    id: 'anna-university',
    name: 'Anna University',
    group: 'sub_vendor_client',
    logoFileName: 'anna-university.png',
    assetPath: '/src/assets/logos/clients/anna-university.png',
  },
  {
    id: 'snr-sons-charitable-trust',
    name: 'SNR Sons Charitable Trust',
    group: 'sub_vendor_client',
    logoFileName: 'snr-sons-charitable-trust.png',
    assetPath: '/src/assets/logos/clients/snr-sons-charitable-trust.png',
  },
  {
    id: 'government-college-of-technology',
    name: 'Government College of Technology',
    group: 'sub_vendor_client',
    logoFileName: 'government-college-of-technology.png',
    assetPath: '/src/assets/logos/clients/government-college-of-technology.png',
  },
  {
    id: 'psg-college-of-arts-and-science',
    name: 'PSG College of Arts and Science',
    group: 'sub_vendor_client',
    logoFileName: 'psg-college-of-arts-and-science.png',
    assetPath: '/src/assets/logos/clients/psg-college-of-arts-and-science.png',
  },
];

export const PLACEMENT_PARTNERS: ClientPartnerLogo[] = [
  {
    id: 'tcs-tata-consultancy-services',
    name: 'TCS – Tata Consultancy Services',
    group: 'placement_partner',
    logoFileName: 'tcs-tata-consultancy-services.svg',
    assetPath: '/src/assets/logos/partners/tcs-tata-consultancy-services.svg',
  },
  {
    id: 'capgemini',
    name: 'Capgemini',
    group: 'placement_partner',
    logoFileName: 'capgemini.svg',
    assetPath: '/src/assets/logos/partners/capgemini.svg',
  },
  {
    id: 'hexaware',
    name: 'Hexaware',
    group: 'placement_partner',
    logoFileName: 'hexaware.svg',
    assetPath: '/src/assets/logos/partners/hexaware.svg',
  },
  {
    id: 'tech-mahindra',
    name: 'Tech Mahindra',
    group: 'placement_partner',
    logoFileName: 'tech-mahindra.svg',
    assetPath: '/src/assets/logos/partners/tech-mahindra.svg',
  },
];

