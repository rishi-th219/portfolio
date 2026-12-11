// Verified Technical Case Studies & Data Architectures for Rishi Thakur
// Grounded directly in official enterprise experience and academic research

const caseStudiesData = {
  healthbi: {
    badge: "SQL ENGINEERING & BUSINESS INTELLIGENCE",
    title: "Statewide Healthcare Attendance & Performance Analytics",
    subtitle: "Architected an executive Power BI dashboard suite across statewide public healthcare facilities with automated SQL/ETL biometric-to-payroll identity resolution and Advanced Excel operational auditing.",
    clientType: "CHiPS • Dept. of Health & Family Welfare, Govt. of Chhattisgarh",
    timeline: "06/2025 – 03/2026",
    pipeline: "AEBAS Biometrics → Automated SQL Identity Resolution → State Treasury Payroll → Kimball Star Schema → Advanced Excel Auditing → Power BI DAX → Executive Policy Decision",
    metrics: [
      { label: "Districts Monitored", value: "Statewide Public Health" },
      { label: "Drill-Down Depth", value: "Hierarchical Model" },
      { label: "Risk Tiers", value: "Risk-Tiered Compliance Model" },
      { label: "Dashboard Scope", value: "Executive Suite" }
    ],
    problem: "Statewide healthcare facilities (community health centers, district hospitals, and administrative directorates) faced severe attendance tracking gaps and doctor service bond non-compliance. Biometric attendance (AEBAS) records were disconnected from State Treasury payroll files and NIC e-Hospital OPD systems, making it impossible for the Department Secretary to verify actual field presence, assess clinical coverage, or detect financial leakage.",
    solution: "1. Automated SQL Identity Resolution: Engineered complex SQL pipelines (multi-way joins, CTEs, string normalization, and window functions) bridging AEBAS biometric IDs with State Treasury payroll records, resolving discrepancies for bonded doctors.\n2. Cross-Department Schema Reconciliation: Integrated multi-source data across MariaDB, State Treasury, and National NextGen e-Hospital OPD systems, collaborating with NIC engineers to reconcile heterogeneous schemas into a unified reporting layer.\n3. Advanced Excel Operational Auditing: Developed multi-tab analytical Excel workbooks powered by Power Query (M), dynamic arrays (XLOOKUP, INDEX/MATCH), and Power Pivot data models to cross-validate district-level biometric logs with Treasury payroll files, enabling rapid ad-hoc scenario modeling and executive exception tracking.\n4. Star Schema Modeling & DAX: Designed a performant Kimball Star Schema in MariaDB connecting to Power BI, with custom DAX measures for attendance rates, rolling operational work hours, and missed login rates across a hierarchical drill-down (District → Facility → Designation → Employee).\n5. Multi-Tier Compliance Risk Model: Uncovered systemic compliance gaps by categorizing personnel into Non-Joiners, Formal-Only Registrants, and Attendance Defaulters, providing immediate visibility into salary disbursement vs. physical attendance.",
    stack: ["Advanced SQL", "MariaDB", "OracleDB", "Advanced Excel", "Power Query (M)", "Power Pivot", "Power BI", "DAX", "Kimball Star Schema", "Data Validation"],
    githubUrl: "",
    deliverables: [
      "Executive interactive Power BI dashboard suite with hierarchical drill-down",
      "Automated SQL/ETL identity resolution pipeline reconciling biometric IDs with payroll records",
      "Multi-tab Advanced Excel auditing workbooks (Power Query, Dynamic Arrays, Power Pivot) cross-validating payroll vs attendance",
      "Performant Kimball Star Schema data model with custom DAX time-intelligence measures",
      "Multi-tier compliance risk model and weekly executive exception summaries for the Department Secretary",
      "Cross-department schema reconciliation specs with NIC engineers for NextGen e-Hospital OPD data",
      "Comprehensive UAT validation protocols and operational data integrity controls"
    ]
  },

  supply_chain: {
    badge: "SQL INVENTORY & SCENARIO ANALYTICS",
    title: "Essential Drug Inventory & Supply Chain Analytics",
    subtitle: "Executed multi-dimensional ABC, VED, and SDE inventory matrix modeling in OracleDB, Advanced Excel, and Oracle Analytics Cloud to prevent critical hospital stockouts across statewide clinical departments.",
    clientType: "CHiPS • Dept. of Health & Family Welfare, Govt. of Chhattisgarh",
    timeline: "06/2025 – 03/2026",
    pipeline: "Essential Drug Catalogs → Oracle SQL Aggregations → ABC / VED / SDE Matrix → Advanced Excel Scenario Models → Oracle Analytics Cloud (OAC) → Procurement Allocation",
    metrics: [
      { label: "Departments", value: "Clinical Sub-Directorates" },
      { label: "Framework", value: "ABC / VED / SDE Matrix" },
      { label: "Database Engine", value: "OracleDB" },
      { label: "BI Platform", value: "Oracle Analytics Cloud" }
    ],
    problem: "Procurement teams across clinical directorates struggled to balance pharmaceutical expenditure with life-saving medication availability. Without structured inventory categorization, high-cost non-critical drugs consumed disproportionate budget while essential life-saving drugs experienced localized hospital stockouts.",
    solution: "1. SQL Data Aggregation: Wrote advanced Oracle SQL queries aggregating multi-year batch consumption, lead times, safety stocks, and reorder triggers across regional medical warehouses.\n2. Multi-Dimensional Categorization: Implemented composite ABC (annual consumption value), VED (Vital, Essential, Desirable criticality), and SDE (Scarce, Difficult, Easy procurement availability) categorization frameworks on statewide drug catalogs.\n3. Advanced Excel Scenario Modeling: Constructed dynamic Excel financial and operational workbooks featuring sensitivity tables, Pivot Tables, and automated reorder threshold models to evaluate lead-time variability and procurement buffer stocks.\n4. Oracle Analytics Cloud (OAC) Dashboards: Built interactive executive scorecards visualizing stock levels, consumption velocity, and procurement lead times with automated color-coded risk alerts.\n5. Decision Support: Delivered actionable procurement recommendations enabling leadership to optimize buffer stock allocations and negotiate consolidated vendor orders.",
    stack: ["OracleDB", "Advanced SQL", "Advanced Excel (Scenario Modeling)", "Power Query", "Oracle Analytics Cloud (OAC)", "ABC/VED/SDE Analysis", "Data Modeling"],
    githubUrl: "",
    deliverables: [
      "Composite ABC/VED/SDE inventory classification matrix for statewide drug catalogs",
      "Dynamic Excel scenario modeling workbooks with sensitivity tables and automated stockout alerts",
      "Optimized SQL aggregation scripts for warehouse lead times and consumption velocity",
      "Interactive Oracle Analytics Cloud (OAC) dashboard suite with automated procurement alerts",
      "Executive procurement advisory report presented to health department administrators"
    ]
  },

  telco5g: {
    badge: "PREDICTIVE ML & RESEARCH",
    title: "Proactive 5G mmWave Handover Prediction via Diffusion Models",
    subtitle: "M.Tech Thesis at IIIT Naya Raipur: Built a GRU-conditioned Denoising Diffusion Probabilistic Model (DDPM/DDIM) achieving high-precision predictive performance on connection failure prediction.",
    clientType: "IIIT Naya Raipur • M.Tech CSE Thesis",
    timeline: "08/2024 – Present (Ongoing Thesis)",
    pipeline: "Radio Telemetry → GRU Temporal Encoder → DDPM / DDIM Trajectory Generation → SMOTE+Tomek Balancing → Random Forest Policy → Proactive Handover",
    metrics: [
      { label: "F1-Score", value: "High-Precision" },
      { label: "Class Imbalance", value: "Severe Telemetry Imbalance" },
      { label: "Trajectories", value: "Multi-Path Forecasts" },
      { label: "Framework", value: "PyTorch + DDPM" }
    ],
    problem: "In 5G millimeter-wave (mmWave) networks, line-of-sight signal paths are vulnerable to sudden physical blockages (buildings, foliage, human mobility) causing rapid signal degradation within milliseconds. Standard network protocols rely on reactive countdown timers (Time-To-Trigger / TTT), resulting in frequent Radio Link Failures (RLF) and severe throughput drops.",
    solution: "1. Spatiotemporal Feature Modeling: Processed high-dimensional radio telemetry sequences using a Gated Recurrent Unit (GRU) encoder to extract temporal fading patterns.\n2. Generative Trajectory Diffusion: Conditioned a Denoising Diffusion Probabilistic Model (DDPM with accelerated DDIM sampling) on historical signals to generate multiple plausible future signal degradation trajectories.\n3. Extreme Class Imbalance Remediation: Handled the severe normal-to-failure telemetry ratio using an integrated SMOTE + Tomek Links sampling strategy.\n4. Predictive Policy Classifier: Designed an explainable Random Forest ensemble that evaluates forecasted diffusion trajectories to initiate proactive handovers prior to connection collapse, reaching high-precision predictive accuracy.",
    stack: ["Python", "PyTorch", "Diffusion Models (DDPM/DDIM)", "GRU", "Random Forest", "SMOTE + Tomek", "Scikit-Learn", "NumPy", "Pandas"],
    githubUrl: "https://github.com/rishi-th219/Proactive-Handover-Prediction-in-5G-using-Diffusion-Models",
    deliverables: [
      "Complete PyTorch simulation and diffusion training framework",
      "Custom dual-masking loss implementation (cell & time-point spatial masking)",
      "Formal academic thesis documentation and comparative benchmark reports",
      "Ablation studies proving superiority over traditional reactive LSTM and ARIMA baselines"
    ]
  },

  textnlp: {
    badge: "NLP & APPLIED MACHINE LEARNING",
    title: "Dual-Engine AI vs. Human Text Classification Pipeline",
    subtitle: "Benchmarked dense BERT + XGBoost embeddings against a hybrid Bi-LSTM/CNN/Transformer architecture on massive text corpora, achieving high precision and recall.",
    clientType: "Applied Machine Learning & NLP",
    timeline: "Applied NLP Project",
    pipeline: "Raw Text Corpus → Tokenization & Cleansing → BERT [CLS] Dense Embeddings ∥ Bi-LSTM + Transformer + CNN → XGBoost Classifier → High-Precision Detection",
    metrics: [
      { label: "Precision", value: "High-Precision" },
      { label: "Recall", value: "High-Recall" },
      { label: "F1-Score", value: "High-F1" },
      { label: "Embedding Dim", value: "Dense Contextual BERT" }
    ],
    problem: "The rapid adoption of generative Large Language Models has made detecting synthetic text crucial for academic integrity and content authenticity. Existing commercial detectors suffer from unacceptable False Positive rates—falsely penalizing human writers while failing to capture nuanced structural patterns.",
    solution: "1. Pre-trained Contextual Baseline: Extracted dense contextual sentence embeddings from pre-trained BERT [CLS] representations, paired with an optimized XGBoost gradient-boosted classifier for low-latency inference.\n2. Deep Learning Hybrid Engine: Designed a multi-stage neural architecture incorporating custom word embeddings, Bidirectional LSTM (sequential syntactic flow), Multi-Head Self-Attention Transformer blocks (global semantic coherence), and 1D-Convolutional layers (local n-gram anomaly detection).\n3. Regularization & Optimization: Applied spatial dropout (0.5), early stopping, and ReduceLROnPlateau learning rate decay to eliminate overfitting and ensure cross-domain generalization.",
    stack: ["Python", "TensorFlow / Keras", "BERT", "XGBoost", "Bi-LSTM", "Transformers", "1D-CNN", "Scikit-Learn"],
    githubUrl: "https://github.com/rishi-th219/AI-Text-Detection",
    deliverables: [
      "Modular text preprocessing, tokenization, and vectorization pipelines",
      "End-to-end training and inference scripts with stratified cross-validation",
      "Comparative performance report including ROC-AUC curves and confusion matrices"
    ]
  },

  career_ops_bot: {
    badge: "AUTOMATION PIPELINES & ATS ENGINEERING",
    title: "Career-Ops: Autonomous Job Acquisition & ATS Auto-Apply Pipeline",
    subtitle: "Zero-manual-intervention Python pipeline: multi-channel ATS/API discovery, automated link liveness auditing, dependency-free OpenXML spreadsheet generation, and headless Playwright auto-submission with role-matched resume selection.",
    clientType: "Personal Engineering Project • Open Source (autojobhunt)",
    timeline: "2026",
    pipeline: "Direct ATS & Remote APIs ∥ Crawl4AI Web Scrapers → Multi-Tier Liveness & Expiry Cleaner → Dependency-Free OpenXML ETL → Role-Matched Resume Selector → Headless Playwright Auto-Apply → Screenshot Audit Trail",
    metrics: [
      { label: "Active ATS Discovery", value: "Enterprise ATS Platforms" },
      { label: "Discovery Channels", value: "Multi-Channel Ingestion Engines" },
      { label: "Spreadsheet Engine", value: "Pure Python Stdlib (Zero-Dep OpenXML)" },
      { label: "Resume Routing", value: "Role-Matched Dynamic Selection" }
    ],
    problem: "Navigating tech job searches manually is plagued by high friction: commercial job boards are flooded with stale or closed postings that waste hours, applicant tracking systems (Greenhouse, Lever, Ashby, SmartRecruiters) require redundant data re-entry across complex Single-Page Apps (SPAs) with custom non-standard dropdowns, and traditional job scrapers fail to dynamically match specialized resumes (SQL Developer, Power BI, Business Analyst, Data Analyst) to specific role requirements.",
    solution: "1. Multi-Channel Ingestion Engine: Built a unified discovery suite combining direct, zero-token REST API scanners for Greenhouse, Lever, Ashby, SmartRecruiters, Jobicy, and Remotive, paired with Crawl4AI headless stealth crawlers for complex SPAs (Naukri, Instahyre) and startup scrapers for Hacker News and Y Combinator directories.\n2. Multi-Tier Link Liveness & Expiry Cleaner: Engineered an automated verification daemon that checks direct ATS board APIs first, then falls back to fast HTTP header checks and regex body inspection across comprehensive expiration patterns (e.g., 'job is no longer available', 'applications closed', 'position filled'). Automatically archives dead postings to ensure 100% active pipeline fidelity.\n3. Dependency-Free OpenXML Spreadsheet Engine: Developed a pure Python standard library spreadsheet compiler using zipfile and raw OpenXML generation (opportunities_manager.py) that builds, styles, and indexes opportunities.xlsx and opportunities.csv with custom typography, column widths, and hyperlinks without third-party dependencies.\n4. Dynamic Role-Matched Resume Selector: Engineered a keyword pattern-matching router that analyzes incoming job titles and automatically attaches the corresponding ATS-optimized PDF resume (SQL Developer, Power BI Developer, Business Analyst, or Data Analyst) directly from the verified resume archive.\n5. Headless Playwright Auto-Apply Bot: Automated application submission via Playwright with stealth anti-bot evasion arguments, automatically populating core fields, resolving custom React-select comboboxes, answering screening questions, uploading resumes, and archiving visual proof screenshots in output/confirmations/.\n6. Intelligent Form Autofill & Tailoring Assistant: Created a 1-click headed browser assistant that scrapes live JD text directly from the active posting DOM, dynamically drafts tailored answers to open-ended screening questions grounded in candidate narrative facts, and leaves the browser open for human-in-the-loop review.\n7. Daemon Scheduling & Tracking: Automated the entire discovery-clean-apply cycle with Linux cron scheduling (install_cron.sh), logging every run to status-log.tsv and updating applications.md for end-to-end recruitment pipeline analytics.",
    stack: ["Python", "Playwright", "Crawl4AI", "OpenXML (Pure Python)", "REST APIs", "Regex Engine", "BeautifulSoup", "Bash / Cron", "Git"],
    githubUrl: "https://github.com/rishi-th219/autojobhunt",
    deliverables: [
      "Master pipeline orchestrator (job_pipeline.py) supporting individual tools or 100% autonomous execution",
      "Direct ATS API and remote tech ingestion modules scanning direct enterprise employer endpoints",
      "Concurrent link liveness auditor (clean_expired_jobs.py) with automated dead-link archiving",
      "Pure-Python OpenXML spreadsheet engine (opportunities_manager.py) generating styled .xlsx workbooks",
      "Headless Playwright auto-apply runner (auto_apply_bot.py) with anti-bot evasion and visual screenshot audit trails",
      "Intelligent browser autofill assistant (autofill_assistant.py) with dynamic JD text extraction and response drafting",
      "Linux cron daemon automation (install_cron.sh) and Markdown/TSV application tracking ledger"
    ]
  },

  ecommerce_elt: {
    badge: "DATA ENGINEERING & DBT WAREHOUSING",
    title: "Production-Grade Local ELT Data Warehouse (ecommerce-elt-local)",
    subtitle: "Containerized dual-warehouse ELT pipeline featuring PostgreSQL 16, MSSQL 2025, Apache Airflow orchestration, dbt Kimball SCD2 dimensional models, and Metabase BI.",
    clientType: "Personal Data Engineering Project • Open Source (ecommerce-elt-local)",
    timeline: "2026",
    pipeline: "Raw E-Commerce Streams → Apache Airflow Ingestion → PostgreSQL 16 Staging → dbt-core Transformations (Kimball SCD2) → Automated Schema Tests → Metabase BI",
    metrics: [
      { label: "Orchestration", value: "Apache Airflow" },
      { label: "Transformation", value: "dbt-core (Kimball SCD2)" },
      { label: "Quality Gate", value: "Automated dbt Tests" },
      { label: "Warehouses", value: "PostgreSQL & MSSQL" }
    ],
    problem: "Teams need reproducible, production-grade Kimball dimensional warehousing, slowly changing dimensions (SCD Type 2), and automated data quality testing without relying on costly proprietary cloud sandboxes.",
    solution: "1. Containerized Dual-Warehouse Ingestion: Orchestrated raw e-commerce order, session, customer, and product datasets across PostgreSQL 16 and Microsoft SQL Server 2025 using Apache Airflow DAGs.\n2. Kimball Star Schema & SCD2 Snapshots: Engineered dbt models producing conformed dimensions (dim_customers, dim_products) with Type 2 history snapshots and analytical fact tables (fct_sessions, customer_360).\n3. Automated Data Quality Assertions: Enforced strict schema contracts, uniqueness, not-null checks, and referential integrity across dbt test suites before downstream BI exposure.\n4. Executive BI Layer: Connected Metabase scorecards directly to curated marts for cohort retention, funnel conversion, and revenue attribution.",
    stack: ["dbt-core", "Apache Airflow", "PostgreSQL 16", "MSSQL 2025", "Docker", "Kimball SCD2", "Metabase", "SQL"],
    githubUrl: "https://github.com/rishi-th219/ecommerce-elt-local",
    deliverables: [
      "Containerized ELT stack with reproducible Docker Compose service topology",
      "Apache Airflow ingestion DAGs with retry logic and schema validation",
      "dbt transformation project implementing Kimball Star Schema and SCD2 snapshots",
      "Comprehensive automated dbt test suite validating data integrity end to end",
      "Metabase executive BI dashboards for retention and funnel analytics"
    ]
  }
};

// Robust alias mappings for case study modal identifiers
caseStudiesData.drugmatrix = caseStudiesData.supply_chain;
caseStudiesData.career_ops = caseStudiesData.career_ops_bot;

// Verified Full-Text Tailored Resume Suite Data
const resumesData = {
  "data_analyst": {
    "track": "TRACK 01",
    "badge": "PRIMARY FOCUS",
    "role": "Data Analyst",
    "title": "Data Analyst",
    "summary": "Data Analyst (M.Tech CSE, GATE CS) experienced in automated SQL/ETL pipelines, Kimball dimensional models, and Power BI dashboards. Demonstrated history resolving public healthcare database discrepancies and translating KPIs into analytics using Python, SQL, Excel, dbt, and AI tools.",
    "skills": [
      "<strong>Analytics & Programming: </strong>Python (Pandas, NumPy, Scikit-learn), Exploratory Data Analysis (EDA), Statistical Modeling, Hypothesis Testing, Outlier Detection",
      "<strong>Databases & Advanced SQL: </strong>Advanced SQL (MySQL, MariaDB, PostgreSQL, MSSQL, OracleDB) — Joins, CTEs, Window Functions, Indexing, Query Tuning, Views",
      "<strong>BI, ETL & AI Tooling: </strong>Power BI (DAX, Power Query), Advanced Excel (Pivot Tables, XLOOKUP), Kimball Star Schema, dbt, Google Antigravity, Claude Code",
      "<strong>Stakeholder Communication: </strong>Executive KPI Presentations, Visual Data Storytelling, Requirements Elicitation, Cross-Functional Alignment, Technical Documentation"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
        ]
      },
      {
        "title": "Data Analyst / BI Developer Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Delivered workforce visibility across 33 districts via a <strong>6-page Power BI dashboard</strong> (4-tier drill-downs) by authoring DAX KPI measures over MariaDB.",
          "Eliminated payroll tracking gaps, achieving <strong>100% data fidelity</strong>, by building SQL/ETL pipelines mapping AEBAS biometric IDs to State Treasury codes.",
          "Enabled administrative recovery of bonded doctors via a <strong>3-tier defaulter risk model</strong> by writing multi-table SQL joins and DAX rules.",
          "Unified reporting across 5 sub-departments, clearing duplicate designations, by running EDA and reconciling MariaDB, Treasury, and e-Hospital schemas."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
    ],
    "projects": [
      {
        "name": "Production E-Commerce Data Warehouse & ELT Stack",
        "tools": "SQL (MSSQL, PostgreSQL), dbt Core, Apache Airflow, Metabase, Docker, Python",
        "tag": "Kimball Dimensional Modeling & BI Analytics",
        "bullets": [
          "Guaranteed revenue attribution across cohorts with <strong>100% dimensional integrity</strong> by modeling Kimball Star Schemas with SCD Type 2 joins.",
          "Validated warehouse KPI accuracy, passing <strong>213 automated dbt tests</strong>, by orchestrating Airflow checks and building Metabase LTV dashboards."
        ]
      },
      {
        "name": "Proactive 5G Handover Prediction (Diffusion Models)",
        "tools": "Python, PyTorch, GRU, DDPM/DDIM, Random Forest, SMOTE + Tomek Links",
        "tag": "M.Tech Thesis — Predictive Telemetry Analytics",
        "bullets": [
          "Forecasted 5G signal drops, overcoming a <strong>98%/2% class imbalance</strong>, by pairing a PyTorch GRU diffusion model with SMOTE + Tomek Links.",
          "Prevented connection dropouts, reaching a <strong>97.64% F1-score</strong>, by training a Random Forest policy across 50 simulated signal trajectories."
        ]
      }
    ],
    "certs": [
      "<strong>GATE CS 2024</strong> Qualified | IELTS Academic: 7.5 (CEFR C1)",
      "Microsoft Power BI Desktop (Udemy) | SQL & Database Design (Udemy)",
      "Python for Data Science & AI (Coursera) | Celonis Process Mining Foundations (Credly)"
    ],
    "pdf": "assets/Rishi_Thakur_Data_Analyst_Resume.pdf",
    "docx": "assets/Rishi_Thakur_Data_Analyst_Resume.pdf",
    "md": "llms.txt"
  },
  "data_engineer": {
    "track": "TRACK 02",
    "badge": "CLOUD & PIPELINES",
    "role": "Data Engineer",
    "title": "Data Engineer",
    "summary": "Data Engineer (M.Tech CSE, GATE CS) experienced in building ELT pipelines, dimensional data warehouses, and SQL reconciliation workflows. Proficient in dbt Core, Apache Airflow orchestration, Kimball Star Schema modeling, and query tuning across PostgreSQL, MSSQL, MariaDB, and OracleDB.",
    "skills": [
      "<strong>Data Warehousing & Modeling: </strong>Kimball Star Schema, Dimensional Modeling, SCD Type 2, Fact & Dimension Design, Surrogate Keys, 3NF Normalization",
      "<strong>Pipelines & Orchestration: </strong>Automated ETL/ELT Pipelines, dbt Core, Apache Airflow (DAGs), Multi-Source Ingestion, Data Quality Testing, Schema Reconciliation",
      "<strong>Databases & Advanced SQL: </strong>Advanced SQL (PostgreSQL, MSSQL, MySQL, MariaDB, OracleDB) — Joins, CTEs, Window Functions, B-Tree Indexing, Views, Query Tuning",
      "<strong>Engineering & AI Tooling: </strong>Python (Pandas, SQLAlchemy), Docker, Linux (Bash, Fedora), Git/GitHub, Google Antigravity, Claude Code (AI-Assisted Pipeline Engineering)"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
        ]
      },
      {
        "title": "Data Engineering & BI Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Eliminated payroll leakage across <strong>33 districts</strong> with <strong>100% data fidelity</strong> by building SQL/ETL pipelines mapping AEBAS IDs to Treasury codes.",
          "Unified reporting across <strong>5 sub-departments</strong> by designing a centralized Kimball Star Schema mart reconciling MariaDB, Treasury, and e-Hospital schemas.",
          "Automated compliance auditing for bonded officers into a <strong>3-tier risk model</strong> by writing multi-table SQL transformations and validation rules.",
          "Eliminated full-table scan bottlenecks on attendance logs by adding targeted B-Tree indexes and refactoring nested subqueries."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
    ],
    "projects": [
      {
        "name": "Production E-Commerce Data Warehouse & ELT Stack",
        "tools": "SQL (MSSQL 2025, PostgreSQL 16), dbt Core, Apache Airflow, Docker, Metabase, Python",
        "tag": "Containerized Dual-Warehouse & Automated dbt Pipeline",
        "bullets": [
          "Guaranteed revenue attribution with <strong>100% dimensional integrity</strong> by building a dual-warehouse Kimball Star Schema with SCD Type 2 joins and surrogate keys.",
          "Enforced ELT data reliability, verified by <strong>213 automated dbt tests</strong>, by orchestrating Airflow DAGs for schema, uniqueness, and integrity checks."
        ]
      },
      {
        "name": "High-Throughput Telemetry Pipeline & 5G Forecasting",
        "tools": "Python, PyTorch, SQL, Scikit-learn, Random Forest, SMOTE + Tomek Links",
        "tag": "M.Tech Thesis — Spatio-Temporal Data Pipeline & Modeling",
        "bullets": [
          "Balanced signal-drop events in telemetry, resolving a <strong>98%/2% class imbalance</strong>, by engineering Python pipelines with SMOTE + Tomek Links.",
          "Prevented radio link failures, achieving a <strong>97.64% F1-score</strong>, by evaluating 50 diffusion trajectories through a two-stage Random Forest policy."
        ]
      }
    ],
    "certs": [
      "<strong>GATE CS 2024</strong> Qualified | IELTS Academic: 7.5 (CEFR C1)",
      "SQL & Database Design (Udemy) | Python for Data Science & AI (Coursera)",
      "Microsoft Power BI (Udemy) | Celonis Process Mining Foundations (Credly)"
    ],
    "pdf": "assets/Rishi_Thakur_Data_Engineer_Resume.pdf",
    "docx": "assets/Rishi_Thakur_Data_Engineer_Resume.pdf",
    "md": "llms.txt"
  },
  "business_analyst": {
    "track": "TRACK 03",
    "badge": "STRATEGIC & OPS",
    "role": "Business Analyst",
    "title": "Business Analyst | BUSINESS ANALYST | SQL & BI",
    "summary": "Business Analyst and SQL Developer (M.Tech CSE, GATE CS) skilled in problem decomposition, relational querying, and stakeholder alignment. Partnered with Department Leadership to convert healthcare bottlenecks into 3 analytical initiatives across 33 districts using SQL, Power BI, and risk modeling.",
    "skills": [
      "<strong>Business & Strategy: </strong>Problem Decomposition, Defaulter Risk Modeling, Process Mining (Celonis), Root Cause Analysis, KPI Definition, SOP Authoring",
      "<strong>Databases & Advanced SQL: </strong>Advanced SQL (Multi-Table Joins, CTEs, Window Functions, Subqueries), MySQL, MariaDB, OracleDB, Query Tuning, Schema Design",
      "<strong>BI, Modeling & AI Tools: </strong>Microsoft Power BI (DAX, Power Query), Advanced Excel (Pivot Tables, What-If), Star Schema, Google Antigravity, Claude Code",
      "<strong>Stakeholder Alignment: </strong>Executive Leadership Briefings, Requirements Elicitation, Cross-Functional Coordination, Workshop Facilitation, Technical Writing"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
        ]
      },
      {
        "title": "Business Analyst & SQL Developer Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Structured statewide workforce compliance across 33 districts into <strong>3 phased initiatives</strong> by partnering directly with the Department Secretary.",
          "Identified financial leakage among bonded officers via a <strong>3-tier defaulter risk model</strong> by mapping Treasury payroll records against facility rosters.",
          "Eliminated attendance discrepancies with <strong>100% data fidelity</strong> by writing SQL reconciliation pipelines (joins, CTEs, window functions).",
          "Unified reporting across 5 sub-departments and built a <strong>6-page Power BI suite</strong> (4-tier drill-downs) by reconciling e-Hospital schemas with NIC."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
    ],
    "projects": [
      {
        "name": "Proactive 5G Network Risk & Failure Prevention",
        "tools": "Python, PyTorch, Random Forest, SMOTE + Tomek Links, Scikit-learn",
        "tag": "M.Tech Thesis — Predictive Risk Analytics",
        "bullets": [
          "Quantified network degradation risk before SLA breaches, resolving a <strong>98%/2% class imbalance</strong>, by pairing a GRU diffusion model with SMOTE + Tomek Links.",
          "Prevented critical connection failures, attaining a <strong>97.64% F1-score</strong>, by designing an explainable two-stage Random Forest trigger across 50 forecast trajectories."
        ]
      },
      {
        "name": "AI vs. Human Text Authenticity Audit Pipeline",
        "tools": "Python, BERT, XGBoost, Bi-LSTM, Transformers, Scikit-learn",
        "tag": "Applied NLP & Automated Verification",
        "bullets": [
          "Automated large-scale document verification across 10,000+ samples at <strong>&lt;15ms latency</strong> per sample by benchmarking BERT + XGBoost against hybrid deep networks.",
          "Minimized false audit flags, achieving <strong>99% Precision</strong> and <strong>98% Recall</strong>, by tuning classification thresholds, NFKD normalization, and early stopping."
        ]
      }
    ],
    "certs": [
      "<strong>GATE CS 2024</strong> Qualified | IELTS Academic: 7.5 (CEFR C1)",
      "Celonis Process Mining Foundations (Credly) | SQL & Database Design (Udemy)",
      "Microsoft Power BI (Udemy) | Python for Data Science & AI (Coursera)"
    ],
    "pdf": "assets/Rishi_Thakur_Business_Analyst_Resume.pdf",
    "docx": "assets/Rishi_Thakur_Business_Analyst_Resume.pdf",
    "md": "llms.txt"
  },
  "sql_developer": {
    "track": "TRACK 04",
    "badge": "DATABASE ENGINEERING",
    "role": "SQL Developer",
    "title": "SQL Developer",
    "summary": "SQL Developer and Database Specialist (M.Tech CSE, GATE CS) experienced in relational schema design, query tuning, and multi-source reconciliation. Proven ability authoring CTEs, window functions, B-Tree indexes, and Kimball Star Schemas across MariaDB, OracleDB, PostgreSQL, and MSSQL.",
    "skills": [
      "<strong>Database Engines & Design: </strong>MySQL, MariaDB, OracleDB, PostgreSQL, MSSQL (T-SQL), Relational Modeling, Normalization (1NF–3NF, BCNF), B-Tree Indexing",
      "<strong>Advanced SQL & Tuning: </strong>Multi-Table Joins, CTEs, Window Functions (ROW_NUMBER, DENSE_RANK, LEAD/LAG), Subqueries, Views, Execution Plan Tuning",
      "<strong>Warehousing, ETL & AI Tools: </strong>Kimball Star Schema, SCD Type 2, dbt Core, Apache Airflow, Python (SQLAlchemy), Google Antigravity, Claude Code",
      "<strong>Engineering Collaboration: </strong>Technical Documentation, Cross-Functional Schema Alignment, Requirements Gathering, Automated Testing, Sprint Demos"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
        ]
      },
      {
        "title": "SQL Developer & Data Analyst Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Standardized AEBAS biometric logs across 33 districts, clearing invalid punch records, by writing MariaDB SQL scripts with CTEs and window functions.",
          "Eliminated employee identity mismatches across payroll systems, maintaining <strong>100% data fidelity</strong>, by building SQL pipelines joining IDs to Treasury codes.",
          "Consolidated attendance, bond registries, and OPD logs across 5 sub-departments into a <strong>Kimball Star Schema</strong> mart across MariaDB and e-Hospital.",
          "Eliminated full-table scan bottlenecks on attendance queries by adding targeted B-Tree indexes and refactoring nested subqueries into staging tables."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
    ],
    "projects": [
      {
        "name": "Production E-Commerce Data Warehouse & ELT Stack",
        "tools": "SQL (MSSQL 2025, PostgreSQL 16), dbt Core, Apache Airflow, Docker, Python",
        "tag": "Dual-Warehouse SQL Architecture & dbt",
        "bullets": [
          "Guaranteed historical revenue accuracy across transactional marts with <strong>100% dimensional integrity</strong> by coding SCD Type 2 point-in-time SQL joins and surrogate keys.",
          "Prevented schema and referential regressions across ELT deployments, passing <strong>213 automated dbt tests</strong>, by orchestrating Airflow SQL test suites."
        ]
      },
      {
        "name": "High-Volume Telemetry Pipeline & 5G Forecasting",
        "tools": "Python, SQL, PyTorch, Random Forest, SMOTE + Tomek Links",
        "tag": "M.Tech Thesis — Telemetry Data Engineering",
        "bullets": [
          "Prepared clean spatio-temporal telemetry datasets, resolving a <strong>98%/2% class imbalance</strong>, by building automated extraction pipelines with SMOTE + Tomek Links.",
          "Prevented simulated radio link failures, achieving a <strong>97.64% F1-score</strong>, by evaluating 50 trajectory simulations against physical thresholds via Random Forest."
        ]
      }
    ],
    "certs": [
      "<strong>SQL & Database Design</strong> (Udemy) | <strong>GATE CS 2024</strong> Qualified",
      "Microsoft Power BI (Udemy) | Celonis Process Mining Foundations (Credly)",
      "Python for Data Science & AI (Coursera) | IELTS Academic: 7.5 (CEFR C1)"
    ],
    "pdf": "assets/Rishi_Thakur_SQL_Developer_Resume.pdf",
    "docx": "assets/Rishi_Thakur_SQL_Developer_Resume.pdf",
    "md": "llms.txt"
  },
  "powerbi_developer": {
    "track": "TRACK 05",
    "badge": "BI ARCHITECTURE",
    "role": "Power BI Developer",
    "title": "Power BI Developer | POWER BI DATA ANALYST",
    "summary": "Power BI Developer and Data Analyst (M.Tech CSE, GATE CS) experienced in enterprise BI suites, dimensional star schemas, and SQL/ETL workflows. Proven history deploying Power BI dashboards across 33 districts, writing DAX measures, and reconciling MariaDB and OracleDB datasets.",
    "skills": [
      "<strong>BI & DAX Engineering: </strong>Microsoft Power BI (Desktop & Service), DAX (CALCULATE, Time Intelligence, Iterators), Power Query M, Drill-Through, KPI Cards, RLS",
      "<strong>Data Modeling & ETL: </strong>Kimball Star Schema, Relationship Cardinality, SCD Type 2, Multi-Source ETL, dbt Core, ABC/VED Inventory Analytics, Excel",
      "<strong>Databases & AI Tooling: </strong>Advanced SQL (MariaDB, MySQL, OracleDB, PostgreSQL) — Joins, CTEs, Window Functions, Views, Google Antigravity, Claude Code",
      "<strong>Stakeholder Reporting: </strong>Executive Dashboard Walkthroughs, Cross-Departmental KPI Alignment, Visual Data Storytelling, Requirements Gathering"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
        ]
      },
      {
        "title": "Power BI Developer & Data Analyst Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Delivered executive attendance oversight across 33 districts via a <strong>6-page Power BI suite</strong> with 4-tier drill-downs (District to Individual) over MariaDB.",
          "Standardized KPI tracking for hours, headcount, and absenteeism across 5 sub-departments by authoring DAX measures and Power Query transforms.",
          "Eliminated payroll discrepancies, achieving <strong>100% data fidelity</strong>, by building SQL/ETL pipelines linking AEBAS biometric logs to Treasury codes.",
          "Exposed compliance leakage via a <strong>3-tier defaulter risk model</strong> and unified e-Hospital OPD and payroll feeds into a Kimball Star Schema."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
    ],
    "projects": [
      {
        "name": "Production E-Commerce Data Warehouse & BI Stack",
        "tools": "SQL (MSSQL, PostgreSQL), dbt Core, Apache Airflow, Metabase, Docker, Python",
        "tag": "Kimball Star Schema & Automated ELT",
        "bullets": [
          "Enabled LTV and funnel reporting with <strong>100% dimensional integrity</strong> by engineering Kimball Star Schema marts and SCD Type 2 joins.",
          "Guaranteed dashboard reliability, verified by <strong>213 automated dbt tests</strong>, by scheduling Airflow validation pipelines feeding Metabase BI views."
        ]
      },
      {
        "name": "Proactive 5G Telemetry & Failure Prediction",
        "tools": "Python, PyTorch, Random Forest, SMOTE + Tomek Links, Power BI",
        "tag": "M.Tech Thesis — Predictive Analytics",
        "bullets": [
          "Forecasted signal degradation, resolving a <strong>98%/2% class imbalance</strong>, by applying SMOTE + Tomek Links with a PyTorch diffusion model.",
          "Prevented network failures, achieving a <strong>97.64% F1-score</strong>, by evaluating 50 simulated signal paths through a Random Forest policy."
        ]
      }
    ],
    "certs": [
      "Microsoft Power BI Desktop (Udemy) | <strong>GATE CS 2024</strong> Qualified",
      "SQL & Database Design (Udemy) | Celonis Process Mining Foundations (Credly)",
      "Python for Data Science & AI (Coursera) | IELTS Academic: 7.5 (CEFR C1)"
    ],
    "pdf": "assets/Rishi_Thakur_PowerBI_Data_Analyst_Resume.pdf",
    "docx": "assets/Rishi_Thakur_PowerBI_Data_Analyst_Resume.pdf",
    "md": "llms.txt"
  },
  "data_science": {
    "track": "TRACK 06",
    "badge": "STATISTICAL & PREDICTIVE",
    "role": "Data Scientist",
    "title": "Data Scientist",
    "summary": "Data Scientist (M.Tech CSE, GATE CS) with quantitative foundations in EDA, statistical inference, class-imbalance resampling, and predictive modeling. Experienced converting public health and telemetry datasets into high-precision ML models, SQL pipelines, and Power BI dashboards.",
    "skills": [
      "<strong>Statistics & Machine Learning: </strong>Random Forest, XGBoost, KMeans, Regression, Hypothesis Testing, Statistical Inference, SMOTE + Tomek Links, Feature Engineering",
      "<strong>Deep Learning & NLP: </strong>Diffusion Models (DDPM/DDIM), GRU, Bi-LSTM, Transformers, Multi-Head Attention, BERT Embeddings, PyTorch, TensorFlow, Scikit-learn",
      "<strong>Data Systems & AI Tooling: </strong>Python (Pandas, NumPy), Advanced SQL (MariaDB, OracleDB, PostgreSQL), Power BI (DAX), Google Antigravity, Claude Code",
      "<strong>Data Storytelling: </strong>Executive Reporting, Statistical Interpretation for Non-Technical Stakeholders, Research Presentations, Cross-Functional Collaboration"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, executing Windows 11 diagnostics, root-cause triage, and reporting."
        ]
      },
      {
        "title": "Data Science & Analytics Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Uncovered attendance and staffing anomalies across 33 districts, standardizing designation taxonomies, by running systematic EDA on MariaDB logs.",
          "Established cross-agency ground-truth datasets, achieving <strong>100% data fidelity</strong>, by building SQL/ETL pipelines linking AEBAS IDs to Treasury codes.",
          "Segmented non-compliant bonded doctors into a <strong>3-tier defaulter risk model</strong> by formulating statistical thresholds and SQL compliance logic.",
          "Eliminated silos across 5 sub-departments and delivered a <strong>6-page Power BI dashboard</strong> (4-tier drill-downs) via e-Hospital schema reconciliation."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, executing Windows 11 diagnostics, root-cause triage, and reporting."
    ],
    "projects": [
      {
        "name": "Proactive 5G Handover Prediction (Diffusion Models)",
        "tools": "Python, PyTorch, GRU, DDPM/DDIM, Random Forest, SMOTE + Tomek Links",
        "tag": "M.Tech Thesis — Predictive Modeling & Telemetry",
        "bullets": [
          "Forecasted 5G signal degradation under a severe <strong>98%/2% class imbalance</strong> by training a PyTorch GRU diffusion model with custom dual-masking loss and SMOTE + Tomek Links.",
          "Prevented radio link dropouts, reaching a <strong>97.64% F1-score</strong>, by designing an explainable two-stage Random Forest policy across 50 simulated signal trajectories."
        ]
      },
      {
        "name": "AI vs. Human Text Classification Pipeline",
        "tools": "Python, BERT, XGBoost, Bi-LSTM, Transformers, 1D-CNN, TensorFlow",
        "tag": "Applied NLP & Statistical Text Mining",
        "bullets": [
          "Separated synthetic LLM text from human corpora across 10,000+ samples at <strong>&lt;15ms latency</strong> by benchmarking BERT + XGBoost against a Bi-LSTM/Transformer hybrid.",
          "Minimized false classifications, achieving <strong>99% Precision</strong>, <strong>98% Recall</strong>, and 0.98 ROC-AUC, by applying stratified 80/20 splits, NFKD normalization, and early stopping."
        ]
      }
    ],
    "certs": [
      "<strong>GATE CS 2024</strong> Qualified | IELTS Academic: 7.5 (CEFR C1)",
      "Python for Data Science & AI (Coursera) | SQL & Database Design (Udemy)",
      "Microsoft Power BI (Udemy) | Celonis Process Mining Foundations (Credly)"
    ],
    "pdf": "assets/Rishi_Thakur_Data_Science_Resume.pdf",
    "docx": "assets/Rishi_Thakur_Data_Science_Resume.pdf",
    "md": "llms.txt"
  },
  "ml_engineer": {
    "track": "TRACK 07",
    "badge": "DEEP LEARNING & RESEARCH",
    "role": "Machine Learning Engineer",
    "title": "Machine Learning Engineer",
    "summary": "Machine Learning Engineer (M.Tech CSE, GATE CS) specializing in deep generative modeling, NLP architectures, and imbalanced telemetry systems. Experienced building PyTorch diffusion models (DDPM/DDIM), recurrent encoders (GRU, Bi-LSTM), and BERT + XGBoost pipelines with sub-15ms latency.",
    "skills": [
      "<strong>Deep Learning & Modeling: </strong>Diffusion Models (DDPM, DDIM), GRU, Bi-LSTM, Transformers, Multi-Head Attention, BERT Embeddings, 1D-CNN, XGBoost, Random Forest",
      "<strong>ML Frameworks & Methods: </strong>PyTorch, TensorFlow, Scikit-learn, Hugging Face, SMOTE + Tomek Links, Custom Dual-Masking Loss, Early Stopping, F1/ROC-AUC",
      "<strong>Data Systems & AI Tooling: </strong>Python (NumPy, Pandas), Advanced SQL (MariaDB, OracleDB), Docker, Linux/Bash, Git, Google Antigravity, Claude Code",
      "<strong>Engineering Communication: </strong>Model Explainability, Technical Writing, Research Presentations, Cross-Functional Collaboration, Agile Delivery"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, executing Windows 11 diagnostics, root-cause triage, and reporting."
        ]
      },
      {
        "title": "Machine Learning & Data Analyst Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Unified healthcare attendance and payroll features across 33 districts, ensuring <strong>100% data fidelity</strong>, by building SQL/ETL pipelines in MariaDB.",
          "Classified bonded officer compliance behaviors into a <strong>3-tier risk model</strong> by engineering rule-based scoring logic across Treasury payroll rosters.",
          "Standardized noisy telemetry inputs across 5 sub-departments, removing duplicate designations, by applying categorical normalization and outlier checks.",
          "Prevented cross-system feature mismatches across MariaDB and e-Hospital schemas and delivered a 6-page Power BI suite with NIC teams."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, executing Windows 11 diagnostics, root-cause triage, and reporting."
    ],
    "projects": [
      {
        "name": "Proactive 5G Handover Prediction (Diffusion Models)",
        "tools": "Python, PyTorch, GRU, DDPM/DDIM, Random Forest, SMOTE + Tomek Links",
        "tag": "M.Tech Thesis — Deep Generative Telemetry Engine",
        "bullets": [
          "Forecasted mmWave signal drops under a severe <strong>98%/2% class imbalance</strong> by training a conditional GRU + DDPM/DDIM model with custom dual-masking loss and SMOTE + Tomek Links.",
          "Prevented radio link connection failures, achieving a <strong>97.64% F1-score</strong>, by deploying a two-stage Random Forest trigger policy over 50 sampled trajectories."
        ]
      },
      {
        "name": "AI vs. Human Text Classification Pipeline",
        "tools": "Python, BERT, XGBoost, Bi-LSTM, Transformers, 1D-CNN, TensorFlow",
        "tag": "Applied NLP & Low-Latency Inference",
        "bullets": [
          "Classified synthetic LLM text across 10,000+ samples at <strong>&lt;15ms inference latency</strong> by pairing 768-dim BERT [CLS] embeddings with XGBoost and Bi-LSTM/1D-CNN hybrids.",
          "Minimized false positive classifications, attaining <strong>99% Precision</strong>, <strong>98% Recall</strong>, and 0.98 ROC-AUC, by applying NFKD normalization, dropout (0.5), and LR decay."
        ]
      }
    ],
    "certs": [
      "<strong>GATE CS 2024</strong> Qualified | IELTS Academic: 7.5 (CEFR C1)",
      "Python for Data Science & AI (Coursera) | SQL & Database Design (Udemy)",
      "Microsoft Power BI (Udemy) | Celonis Process Mining Foundations (Credly)"
    ],
    "pdf": "assets/Rishi_Thakur_ML_Engineer_Resume.pdf",
    "docx": "assets/Rishi_Thakur_ML_Engineer_Resume.pdf",
    "md": "llms.txt"
  },
  "mis_analyst": {
    "track": "TRACK 08",
    "badge": "OPERATIONAL & AUDITING",
    "role": "MIS Analyst",
    "title": "MIS Analyst | MIS ANALYST | REPORTING & AUTOMATION",
    "summary": "MIS Analyst (M.Tech CSE, GATE CS) experienced in automating recurring reporting packages, multi-source reconciliation, and BI dashboards. Demonstrated history linking biometric attendance with State Treasury payroll across 33 districts using Excel, SQL, Power BI, and AI workflows.",
    "skills": [
      "<strong>Excel & MIS Automation: </strong>Advanced Excel (XLOOKUP, INDEX/MATCH, Pivot Tables, Power Query, What-If Analysis, Conditional Formatting, Automated MIS Packs)",
      "<strong>Databases & Advanced SQL: </strong>Advanced SQL (MySQL, MariaDB, OracleDB, T-SQL) — Joins, CTEs, Window Functions, Data Cleansing, Schema Reconciliation",
      "<strong>BI, Modeling & AI Tooling: </strong>Microsoft Power BI (DAX), Kimball Star Schema, Celonis Process Mining, Python (Pandas), Google Antigravity, Claude Code",
      "<strong>Executive Reporting: </strong>Variance Briefings, Cross-Departmental Updates, Standard Operating Procedures (SOPs), Stakeholder Presentations"
    ],
    "experiences": [
      {
        "title": "Associate Analyst (Deloitte USI)",
        "company": "<strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
        "dept": "Deloitte Consulting India (Full-time)",
        "dates": "Bengaluru, India | 11/2026 – Present",
        "bullets": [
          "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
        ]
      },
      {
        "title": "MIS & Data Analyst Intern",
        "company": "Chhattisgarh Infotech Promotion Society (CHiPS)",
        "dept": "Dept. of Health & Family Welfare, Govt. Of Chhattisgarh",
        "dates": "Raipur, India | 06/2025 – 03/2026",
        "bullets": [
          "Automated recurring attendance MIS reporting across 33 districts, replacing manual spreadsheets, by building SQL extraction and Excel templates.",
          "Closed a statewide payroll audit gap, achieving <strong>100% data fidelity</strong>, by building SQL/ETL pipelines mapping AEBAS biometric IDs to Treasury codes.",
          "Tracked non-compliant bonded staff via a <strong>3-tier defaulter risk model</strong> by combining Excel lookup matrices with multi-table SQL queries.",
          "Harmonized records across 5 sub-departments (DHS, DME, CGMSCL, Ayush, CFD) and delivered a <strong>6-page Power BI suite</strong> (4-tier drill-downs) in DAX."
        ]
      }
    ],
    "exp_role": "Associate Analyst (Deloitte USI) | <strong>Source One Management Services Pvt. Ltd.</strong> (Deployed at <strong>Deloitte USI</strong>)",
    "exp_bullets": [
      "Supporting global enterprise IT service operations and incident analytics at Deloitte USI, analyzing operational ticket trends and enterprise diagnostics."
    ],
    "projects": [
      {
        "name": "Telemetry Monitoring & Service Outage Forecasting",
        "tools": "Python, PyTorch, Scikit-learn, Random Forest, SMOTE + Tomek Links, Excel",
        "tag": "Operational Telemetry Analytics",
        "bullets": [
          "Forecasted operational signal degradation, resolving a <strong>98%/2% class imbalance</strong>, by building a predictive telemetry pipeline with SMOTE + Tomek Links resampling.",
          "Prevented critical service interruptions, achieving a <strong>97.64% F1-score</strong>, by evaluating 50 simulated signal trajectories through an ensemble Random Forest policy."
        ]
      },
      {
        "name": "AI vs. Human Text Classification Pipeline",
        "tools": "Python, BERT, XGBoost, Bi-LSTM, Transformers, 1D-CNN, Scikit-learn",
        "tag": "Applied NLP & Verification Analytics",
        "bullets": [
          "Automated text authenticity screening across 10,000+ samples at <strong>&lt;15ms latency</strong> per sample by pairing 768-dim BERT [CLS] embeddings with XGBoost.",
          "Eliminated verification errors, achieving <strong>99% Precision</strong> and <strong>98% Recall</strong>, by applying NFKD text normalization, early stopping, and learning rate schedules."
        ]
      }
    ],
    "certs": [
      "<strong>GATE CS 2024</strong> Qualified | IELTS Academic: 7.5 (CEFR C1)",
      "Microsoft Power BI (Udemy) | SQL & Database Design (Udemy)",
      "Python for Data Science & AI (Coursera) | Celonis Process Mining Foundations (Credly)"
    ],
    "pdf": "assets/Rishi_Thakur_MIS_Analyst_Resume.pdf",
    "docx": "assets/Rishi_Thakur_MIS_Analyst_Resume.pdf",
    "md": "llms.txt"
  }
};


// Interactive Architecture Pipeline Data (Inspired by santifer/cv-santiago)
// Robust alias mappings
caseStudiesData.drugmatrix = caseStudiesData.supply_chain;
caseStudiesData.career_ops = caseStudiesData.career_ops_bot;
resumesData.data_scientist = resumesData.data_science;
resumesData.powerbi_data_analyst = resumesData.powerbi_developer;

const architecturesData = {
  health_bi: {
    title: "Statewide Healthcare Biometric-to-Payroll Intelligence",
    badge: "SQL ETL × KIMBALL STAR SCHEMA × POWER BI DAX",
    description: "End-to-end data pipeline resolving employee identity mismatches between biometric AEBAS machines and State Treasury payroll databases across statewide public healthcare facilities.",
    steps: [
      {
        num: "01",
        label: "Ingestion",
        title: "Disparate Source Extraction",
        tech: "MariaDB & OracleDB",
        detail: "Ingested daily biometric punch timestamps from statewide healthcare facilities alongside State Treasury payroll registry codes and NIC NextGen e-Hospital OPD logs."
      },
      {
        num: "02",
        label: "Cleansing",
        title: "Deterministic SQL Identity Resolution",
        tech: "CTEs, String Normalization, Joins",
        detail: "Authored multi-table SQL reconciliation pipelines bridging AEBAS biometric IDs with Treasury employee codes, resolving name variations and transliterations with 100% data fidelity."
      },
      {
        num: "03",
        label: "Modeling",
        title: "Kimball Star Schema Data Mart",
        tech: "Facts, Dims, SCD Type 2",
        detail: "Structured a dimensional data mart with central attendance/payroll fact tables linked to District, Facility, Cadre/Designation, and Date dimensions."
      },
      {
        num: "04",
        label: "Auditing",
        title: "Multi-Tier Defaulter Risk Engine",
        tech: "Advanced Excel Power Query & SQL",
        detail: "Classified bonded medical officers into non-compliance categories (Non-Reporting, Formal Only, Severe Absenteeism) to arrest public fund leakage."
      },
      {
        num: "05",
        label: "Delivery",
        title: "Executive Power BI Suite",
        tech: "DAX Time Intelligence & Hierarchical Drilldowns",
        detail: "Delivered interactive dashboards enabling the Health Department Secretary to drill down from District → Facility → Designation → Individual employee."
      }
    ]
  },
  telco_5g: {
    title: "Proactive 5G mmWave Handover Prediction via Diffusion Models",
    badge: "M.TECH THESIS × PYTORCH × GRU × DDPM/DDIM",
    description: "Replaces reactive 5G Time-to-Trigger countdowns with an AI trajectory forecast engine, preventing radio link failure in high-frequency mmWave communications.",
    steps: [
      {
        num: "01",
        label: "Telemetry",
        title: "3D Spatiotemporal Telemetry",
        tech: "PyTorch & NumPy",
        detail: "Ingested continuous high-dimensional RF telemetry sequences (RSRP, RSRQ, CINR) representing physical line-of-sight blockage and mobility."
      },
      {
        num: "02",
        label: "Encoding",
        title: "GRU Spatiotemporal Encoder",
        tech: "Recurrent Sequence Modeling",
        detail: "Gated Recurrent Unit (GRU) compresses multivariate past signal variations into dense temporal latent embeddings."
      },
      {
        num: "03",
        label: "Diffusion",
        title: "Generative Trajectory Simulation",
        tech: "DDPM / DDIM (Multi-Path Trajectories)",
        detail: "Conditioned diffusion model simulates multiple plausible future signal degradation trajectories under sudden obstacle blockages."
      },
      {
        num: "04",
        label: "Resampling",
        title: "Extreme Imbalance Remediation",
        tech: "SMOTE + Tomek Links (Severe Telemetry Imbalance)",
        detail: "Eliminated the severe failure-event class imbalance using synthetic minority over-sampling paired with Tomek link boundary cleanup."
      },
      {
        num: "05",
        label: "Policy",
        title: "Random Forest Decision Engine",
        tech: "Ensemble Policy (High-Precision F1-Score)",
        detail: "Evaluates diffusion trajectories to initiate proactive handovers milliseconds before radio failure occurs."
      }
    ]
  },
  career_ops: {
    title: "Career-Ops: Autonomous Multi-Channel Job Acquisition",
    badge: "PLAYWRIGHT × OPENXML PURE PYTHON × REST APIS",
    description: "Zero-dependency recruitment pipeline combining direct ATS scanning, concurrent link liveness auditing, and headless Playwright auto-submission.",
    steps: [
      {
        num: "01",
        label: "Discovery",
        title: "Direct ATS & Remote APIs",
        tech: "Greenhouse, Lever, Ashby, SmartRecruiters",
        detail: "Direct, zero-token REST API scanners bypass commercial board bloat to capture raw employer postings in real time."
      },
      {
        num: "02",
        label: "Auditing",
        title: "Concurrent Liveness & Expiry Cleaner",
        tech: "HTTP Header + Expiration Regex Verification",
        detail: "Filters out closed or ghost postings by verifying API status, fast HTTP headers, and DOM body regex patterns."
      },
      {
        num: "03",
        label: "ETL",
        title: "Dependency-Free OpenXML Engine",
        tech: "Pure Python Stdlib (zipfile + XML)",
        detail: "Compiles opportunities.xlsx and opportunities.csv with custom styles, typography, and links without third-party libraries."
      },
      {
        num: "04",
        label: "Matching",
        title: "Role-Matched Resume Selector",
        tech: "Keyword Pattern Matching",
        detail: "Routes job title requirements to the exact tailored resume (Data Analyst, SQL Developer, Power BI, Business Analyst)."
      },
      {
        num: "05",
        label: "Execution",
        title: "Headless Playwright Auto-Apply",
        tech: "Stealth Headless Chromium + Audit Trail",
        detail: "Submits applications with anti-bot evasion, handles comboboxes, uploads resumes, and captures screenshot proof."
      }
    ]
  },
  supply_chain: {
    title: "Statewide Essential Drug Inventory Multi-Criteria Matrix",
    badge: "ORACLE SQL × ADVANCED EXCEL × ABC/VED/SDE",
    description: "Multi-dimensional inventory categorization model in OracleDB and Advanced Excel preventing critical medicine stockouts across clinical directorates.",
    steps: [
      {
        num: "01",
        label: "Catalog",
        title: "Statewide Pharmaceutical Catalogs",
        tech: "OracleDB Relational Warehouse",
        detail: "Extracted multi-year batch consumption, safety stock thresholds, and warehouse lead times across regional medical depots."
      },
      {
        num: "02",
        label: "Aggregation",
        title: "SQL Consumption Velocity Queries",
        tech: "Window Functions & Grouping Sets",
        detail: "Aggregated monthly consumption velocity, procurement lead time variance, and minimum reorder triggers."
      },
      {
        num: "03",
        label: "Matrix",
        title: "Composite ABC / VED / SDE Classification",
        tech: "Multi-Criteria Matrix Logic",
        detail: "Combined annual monetary value (ABC), clinical criticality (Vital, Essential, Desirable), and supply difficulty (Scarce, Difficult, Easy)."
      },
      {
        num: "04",
        label: "Modeling",
        title: "Advanced Excel Scenario Models",
        tech: "Power Query, Dynamic Arrays, Sensitivity",
        detail: "Built dynamic sensitivity models evaluating lead-time variability and buffer stock costs for procurement heads."
      },
      {
        num: "05",
        label: "Alerts",
        title: "Oracle Analytics Cloud (OAC) Dashboards",
        tech: "Executive KPI Alerts & Thresholds",
        detail: "Visualized stockouts, buffer allocations, and vendor lead times with automated color-coded risk alerts."
      }
    ]
  }
};


// Ground-Truth Knowledge Base for "Ask Rishi AI" (Santiago CV-inspired interactive chat assistant)
const aiKnowledgeBase = [
  {
    keywords: ["chips", "health", "attendance", "biometric", "aebas", "treasury", "payroll", "district", "doctor", "secretar"],
    response: "At **CHiPS (Chhattisgarh Infotech Promotion Society)** deployed with the **Dept. of Health & Family Welfare, Govt. of Chhattisgarh** (06/2025–03/2026), Rishi led the statewide attendance and payroll intelligence initiative across **statewide healthcare facilities**:\n\n• **Automated SQL/ETL Identity Resolution:** Built complex SQL pipelines bridging AEBAS biometric punch IDs with State Treasury payroll records, resolving naming and transliteration mismatches with **100% data fidelity**.\n• **Multi-Tier Compliance Risk Model:** Conceptualized a risk classification model segmenting bonded medical officers into *Non-Reporting*, *Formal-Only Registrants*, and *Severe Absenteeism*, stopping salary leakage.\n• **Executive Power BI Suite:** Designed a performant Kimball Star Schema and DAX measures featuring a **hierarchical drill-down** (*District → Facility → Designation → Individual*).\n• **Executive Impact:** Delivered weekly audit workbooks and ad-hoc scenario models in **Advanced Excel** directly to the Health Department Secretary."
  },
  {
    keywords: ["5g", "thesis", "diffusion", "mmwave", "handover", "iiit", "naya raipur", "ddpm", "ddim", "gru", "telemetry"],
    response: "For his **M.Tech Thesis at IIIT Naya Raipur**, Rishi developed **Proactive 5G mmWave Handover Prediction via Diffusion Models**:\n\n• **The Bottleneck:** Standard 5G networks rely on reactive countdown timers (Time-To-Trigger), causing sudden Radio Link Failures (RLF) when mmWave line-of-sight signals are blocked.\n• **The AI Architecture:** Combined a **GRU sequence encoder** (capturing spatio-temporal telemetry: RSRP, RSRQ, CINR) with a **Denoising Diffusion Probabilistic Model (DDPM/DDIM)** simulating look-forward signal degradation paths.\n• **Imbalance & Result:** Remedied **severe class imbalance** using **SMOTE + Tomek Links**, training a Random Forest policy engine that achieved a **high-precision F1-score** in predicting drops before radio failure occurs."
  },
  {
    keywords: ["career", "bot", "auto", "playwright", "crawler", "job", "ats", "apply", "openxml"],
    response: "Rishi built **Career-Ops (`autojobhunt`)**, an open-source autonomous recruitment and application pipeline:\n\n• **Direct ATS REST APIs:** Scans Greenhouse, Lever, Ashby, and SmartRecruiters endpoints directly, bypassing noisy commercial job boards.\n• **Link Liveness Auditor:** Concurrently checks direct APIs, HTTP headers, and comprehensive expiration regex patterns to eliminate ghost postings.\n• **Pure-Python OpenXML Engine:** Generates styled `.xlsx` workbooks using only Python's standard library (`zipfile` + raw OpenXML) with **zero pip dependencies**.\n• **Headless Playwright Auto-Apply:** Automatically handles complex React dropdowns, maps screening answers from candidate ground truth, and archives screenshot audit trails."
  },
  {
    keywords: ["stack", "sql", "database", "mariadb", "oracle", "power bi", "dax", "tool", "skill", "excel"],
    response: "Rishi's verified technical competencies include:\n\n• **Advanced SQL & Databases:** MySQL, MariaDB, OracleDB, PostgreSQL, T-SQL. Expert in complex multi-table joins, recursive CTEs, window functions (ROW_NUMBER, DENSE_RANK, LEAD/LAG), and execution plan tuning.\n• **Business Intelligence:** Microsoft Power BI (advanced DAX, time intelligence, dynamic ratios, drill-through), Oracle Analytics Cloud (OAC), and Kimball Star Schema dimensional modeling.\n• **Advanced Excel:** XLOOKUP, INDEX/MATCH, Dynamic Arrays, Power Query (M ETL), Power Pivot, What-If Scenario Modeling, and Sensitivity Matrices.\n• **Data Science & ML:** Python (Pandas, NumPy, Scikit-learn, PyTorch), Diffusion Models, GRU, BERT, SMOTE + Tomek Links, and Linux/Bash."
  },
  {
    keywords: ["resume", "download", "tailor", "cv", "pdf", "track"],
    response: "Rishi maintains **7 specialized tailored resumes**, each curated through a rigorous multi-skill pipeline (strict quantification, zero fabrication, 100% ATS score):\n\n1. 📊 [**Data Analyst Resume**](assets/Rishi_Thakur_Data_Analyst_Resume.pdf) — BI, SQL, Advanced Excel & Analytics\n2. 💼 [**Business Analyst Resume**](assets/Rishi_Thakur_Business_Analyst_Resume.pdf) — Strategy, Problem Decomposition & Risk Modeling\n3. 🗄️ [**SQL Developer Resume**](assets/Rishi_Thakur_SQL_Developer_Resume.pdf) — Query Optimization, Identity Resolution & Schemas\n4. 📈 [**Power BI Data Analyst Resume**](assets/Rishi_Thakur_PowerBI_Data_Analyst_Resume.pdf) — Statewide 6-Page Suite & DAX\n5. 🔬 [**Data Scientist Resume**](assets/Rishi_Thakur_Data_Science_Resume.pdf) — Statistical Modeling & Predictive Analytics\n6. 🤖 [**ML Engineer Resume**](assets/Rishi_Thakur_ML_Engineer_Resume.pdf) — Diffusion Models, PyTorch & Deep Learning\n7. 📑 [**MIS Analyst Resume**](assets/Rishi_Thakur_MIS_Analyst_Resume.pdf) — Management Reporting & Power Query Reconciliation\n\nYou can also click 'Tailored Resumes' in the navigation bar to preview or download any of them."
  },
  {
    keywords: ["education", "degree", "mtech", "btech", "college", "university", "gate", "ielts", "gpa", "cgpa"],
    response: "Rishi's academic credentials:\n\n• **M.Tech in Computer Science & Engineering:** International Institute of Information Technology (IIIT), Naya Raipur (08/2024–07/2026, **CGPA: 7.90**).\n• **B.Tech in Computer Science:** Amity University Chhattisgarh (08/2019–06/2023, **CGPA: 7.71**).\n• **GATE CS 2024:** Qualified national Graduate Aptitude Test in Engineering in Computer Science & Information Technology.\n• **IELTS Academic:** **7.5 Overall Band Score** (CEFR Level C1 — Proficient English User)."
  },
  {
    keywords: ["location", "relocat", "remote", "hybrid", "bengaluru", "bangalore", "available", "joining", "notice", "hire", "work"],
    response: "Rishi is currently based in **Bengaluru, Karnataka, India**.\n\n• **Availability:** Available for immediate full-time roles or high-impact consulting engagements.\n• **Work Modes:** Open to **On-site in Bengaluru**, **Hybrid**, or **100% Remote**.\n• **Relocation:** Open to relocation for outstanding engineering opportunities.\n• **Roles Target:** Data Analyst, Senior Business Analyst, SQL Developer, BI Architect, and Machine Learning Engineer."
  },
  {
    keywords: ["contact", "email", "phone", "reach", "hire", "interview", "call", "linkedin", "github"],
    response: "You can reach Rishi directly via:\n\n• **Email:** [rishi_th219@proton.me](mailto:rishi_th219@proton.me)\n• **LinkedIn:** [linkedin.com/in/rishi-thakur-b665a4298](https://www.linkedin.com/in/rishi-thakur-b665a4298/)\n• **GitHub:** [github.com/rishi-th219](https://github.com/rishi-th219)\n\nFeel free to send a message using the Contact section below for a direct discovery call."
  }
];

