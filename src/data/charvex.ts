export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  whatWeOffer: string[];
  howItWorks: { step: string; title: string; detail: string }[];
  businessBenefits: string[];
  deliverables: string[];
  technologies: string[];
  metric: { value: string; label: string };
  accent: "blue" | "teal" | "indigo" | "cyan";
}

export const services: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    shortTitle: "Web Engineering",
    tagline: "High-speed corporate portals, SaaS platforms, and interactive 3D web experiences.",
    summary:
      "We engineer production-grade web applications using modern React, Next.js, and WebGL architectures—built for sub-second speed, search visibility, and enterprise reliability.",
    whatWeOffer: [
      "Custom Next.js & TypeScript corporate websites and web applications",
      "Interactive 3D/WebGL product showcases and scroll-choreographed experiences",
      "Multi-tenant SaaS portals with role-based access control and billing",
      "Headless CMS integrations, localization, and technical SEO optimization",
    ],
    howItWorks: [
      { step: "01", title: "Architecture & Wireframing", detail: "We map user journeys, Core Web Vitals targets, and API contracts before writing a line of code." },
      { step: "02", title: "Component & Motion Engineering", detail: "Design-system-driven UI paired with hardware-accelerated 60fps animations." },
      { step: "03", title: "Security & Edge Launch", detail: "Automated testing, Lighthouse optimization, and global CDN edge deployment." },
    ],
    businessBenefits: [
      "Higher visitor-to-enquiry conversion through responsive, trustworthy UX",
      "Full codebase ownership with clean, maintainable modular architecture",
      "99.95% uptime backed by automated CI/CD and edge caching",
    ],
    deliverables: ["Production Next.js Repo", "Design System & UI Kit", "SEO & Schema Setup", "Analytics & Telemetry"],
    technologies: ["Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS", "PostgreSQL"],
    metric: { value: "98+", label: "Target Lighthouse Performance" },
    accent: "blue",
  },
  {
    id: "mobile-apps",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    tagline: "Seamless iOS and Android applications engineered for daily business and consumer scale.",
    summary:
      "From field-service logistics apps to customer-facing commerce platforms, we build intuitive, offline-capable mobile experiences with native hardware integration.",
    whatWeOffer: [
      "Cross-platform iOS & Android apps with React Native and Flutter",
      "Offline-first synchronization for field operations and delivery teams",
      "Real-time push notifications, GPS tracking, and biometric authentication",
      "App Store & Google Play compliance, release pipelines, and crash telemetry",
    ],
    howItWorks: [
      { step: "01", title: "Mobile UX & Prototyping", detail: "Thumb-friendly flows tested across screen sizes before native build." },
      { step: "02", title: "API & Offline Sync Layer", detail: "Resilient local storage and real-time WebSocket or REST sync." },
      { step: "03", title: "Device QA & Store Rollout", detail: "Automated regression suites on physical devices and phased store releases." },
    ],
    businessBenefits: [
      "Unified codebase cutting time-to-market by up to 40%",
      "Reliable field operations even in low-connectivity environments",
      "Consistent brand experience across desktop and mobile ecosystems",
    ],
    deliverables: ["iOS & Android Builds", "Push & Auth Integration", "API SDK", "Store Deployment Guide"],
    technologies: ["React Native", "Flutter", "TypeScript", "Firebase", "REST / GraphQL", "SQLite"],
    metric: { value: "40%", label: "Faster Cross-Platform Delivery" },
    accent: "teal",
  },
  {
    id: "ai-data-science",
    title: "AI & Data Science",
    shortTitle: "AI & Data Science",
    tagline: "Turn fragmented operational data into executive clarity, copilots, and predictive decisions.",
    summary:
      "We design intelligent data pipelines, RAG knowledge assistants, and real-time analytics platforms that eliminate manual reporting and surface actionable insights.",
    whatWeOffer: [
      "Enterprise RAG AI assistants grounded in internal SOPs and documents",
      "Executive BI dashboards with live KPI tracking and anomaly alerts",
      "Automated ETL data warehousing and warehouse modeling",
      "Document OCR extraction, invoice intelligence, and workflow triage",
    ],
    howItWorks: [
      { step: "01", title: "Data Audit & Governance", detail: "Unify disparate databases and spreadsheets into clean, secure schemas." },
      { step: "02", title: "Pipeline & Copilot Build", detail: "Deploy vector indexing, LLM orchestration, and interactive BI views." },
      { step: "03", title: "Evaluation & Guardrails", detail: "Measure accuracy, latency, and permission boundaries continuously." },
    ],
    businessBenefits: [
      "Cuts manual reporting and document lookup hours across teams",
      "Grounded, auditable AI responses with strict enterprise privacy",
      "Real-time visibility across sales, inventory, and service SLAs",
    ],
    deliverables: ["ETL Pipelines", "Interactive BI Portal", "Private AI Copilot", "Evaluation Suite"],
    technologies: ["Python", "LangChain", "OpenAI / Gemini APIs", "PostgreSQL", "BigQuery", "Power BI"],
    metric: { value: "5x", label: "Faster Operational Reporting" },
    accent: "indigo",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    shortTitle: "Machine Learning",
    tagline: "Custom predictive models trained on your domain data for forecasting, vision, and scoring.",
    summary:
      "Beyond off-the-shelf APIs, our ML engineers build, fine-tune, and deploy bespoke forecasting, classification, and computer vision models directly into production workflows.",
    whatWeOffer: [
      "Demand, inventory, and revenue forecasting models",
      "Computer vision inspection, quality grading, and barcode/label detection",
      "Customer churn prediction, lead scoring, and recommendation engines",
      "MLOps model monitoring, drift detection, and scheduled retraining",
    ],
    howItWorks: [
      { step: "01", title: "Feature Engineering", detail: "Clean historical datasets and identify high-signal predictive features." },
      { step: "02", title: "Model Training & Validation", detail: "Benchmark classical and deep architectures against clear business KPIs." },
      { step: "03", title: "Low-Latency Inference API", detail: "Containerized endpoints with automated drift monitoring." },
    ],
    businessBenefits: [
      "Reduces stockouts and over-ordering through accurate demand curves",
      "Automates visual and tabular QA that previously required manual review",
      "Continuous model accuracy improvements as new operational data arrives",
    ],
    deliverables: ["Trained Model Weights", "Inference Microservice", "Drift Dashboard", "Reproducible Notebooks"],
    technologies: ["PyTorch", "Scikit-learn", "FastAPI", "Docker", "MLflow", "ONNX"],
    metric: { value: "94%", label: "Forecast & Classification Precision" },
    accent: "cyan",
  },
  {
    id: "erp-systems",
    title: "ERP Systems",
    shortTitle: "ERP Systems",
    tagline: "Tailored enterprise resource planning built around your exact operations—not rigid templates.",
    summary:
      "We replace disconnected spreadsheets and bloated legacy software with custom modular ERP platforms covering inventory, procurement, billing, HR, and multi-branch operations.",
    whatWeOffer: [
      "Custom inventory, warehouse, and multi-branch stock management",
      "Automated GST-ready invoicing, purchase orders, and vendor ledgers",
      "Role-based approvals, audit trails, and departmental permission matrices",
      "Migration from legacy ERPs or spreadsheets with zero data loss",
    ],
    howItWorks: [
      { step: "01", title: "Process Mapping", detail: "Shadow real workflows across procurement, finance, and warehouse teams." },
      { step: "02", title: "Modular Core & Ledger", detail: "Build auditable, transactional modules with strict role permissions." },
      { step: "03", title: "Data Migration & Training", detail: "Verify historical imports and onboard staff with role-specific guides." },
    ],
    businessBenefits: [
      "Eliminates duplicate data entry across sales, warehouse, and accounts",
      "Zero per-seat SaaS licensing bloat as your headcount scales",
      "Real-time branch-level profitability and stock visibility",
    ],
    deliverables: ["Modular Web ERP", "Role & Audit Engine", "Accounting Export", "Team Onboarding Kit"],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Redis", "PDF Engine"],
    metric: { value: "65%", label: "Reduction in Manual Reconciliation" },
    accent: "blue",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    tagline: "Minimalist, research-backed interfaces and 3D interactive systems that command enterprise trust.",
    summary:
      "Great engineering deserves effortless clarity. Our product designers craft cohesive design systems, interactive prototypes, and accessibility-first interfaces tailored to conversion.",
    whatWeOffer: [
      "User research, information architecture, and stakeholder workshops",
      "High-fidelity Figma design systems with tokens and dark/light parity",
      "Interactive 3D motion storyboards and micro-interaction prototypes",
      "WCAG AA accessibility audits and conversion-rate UX improvements",
    ],
    howItWorks: [
      { step: "01", title: "UX Audit & Information Flow", detail: "Simplify complex multi-step workflows into intuitive screens." },
      { step: "02", title: "Visual System & 3D Direction", detail: "Establish typography, spacing grids, and kinetic interaction rules." },
      { step: "03", title: "Developer-Ready Handoff", detail: "Tokenized specs and interactive prototypes ready for sprint execution." },
    ],
    businessBenefits: [
      "Builds immediate executive credibility with enterprise buyers",
      "Reduces engineering rework through structured component tokens",
      "Increases task completion rates and cuts user onboarding friction",
    ],
    deliverables: ["Figma Design System", "Interactive Prototype", "Motion Guidelines", "Accessibility Report"],
    technologies: ["Figma", "Framer Motion", "Three.js", "Tailwind Tokens", "Storybook", "WCAG 2.1"],
    metric: { value: "2.4x", label: "Average User Engagement Lift" },
    accent: "teal",
  },
  {
    id: "automation-devops",
    title: "Automation & DevOps",
    shortTitle: "Automation & DevOps",
    tagline: "Resilient cloud infrastructure, CI/CD pipelines, and automated business workflows.",
    summary:
      "We modernize deployments and eliminate repetitive operational bottlenecks through infrastructure-as-code, containerized microservices, and resilient webhook automations.",
    whatWeOffer: [
      "Zero-downtime CI/CD pipelines with GitHub Actions and Docker",
      "AWS, Google Cloud, and Azure architecture with auto-scaling & backups",
      "Business workflow automation connecting CRM, ERP, Slack, and Email",
      "24/7 observability, log aggregation, security hardening, and SSL/WAF",
    ],
    howItWorks: [
      { step: "01", title: "Infrastructure & Bottleneck Audit", detail: "Identify single points of failure, cloud overspend, and manual tasks." },
      { step: "02", title: "IaC & Pipeline Automation", detail: "Codify cloud environments and automated build-test-deploy workflows." },
      { step: "03", title: "Observability & Runbooks", detail: "Configure real-time alerts, automated backups, and failover drills." },
    ],
    businessBenefits: [
      "Eliminates risky manual server deployments and weekend outages",
      "Optimizes cloud compute spend by rightsizing workloads",
      "Frees engineering and ops teams from repetitive manual triggers",
    ],
    deliverables: ["Terraform / IaC Templates", "CI/CD Pipelines", "Monitoring Stack", "Disaster Recovery Plan"],
    technologies: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Terraform", "n8n / Temporal"],
    metric: { value: "99.98%", label: "Production Infrastructure Uptime" },
    accent: "indigo",
  },
  {
    id: "iot-solutions",
    title: "IoT Solutions",
    shortTitle: "IoT Solutions",
    tagline: "Connected device telemetry, edge gateways, and real-time operational command dashboards.",
    summary:
      "We bridge physical hardware and cloud intelligence—building secure MQTT/HTTP telemetry ingestion, device health diagnostics, and live customer/operator monitoring portals.",
    whatWeOffer: [
      "Real-time IoT device telemetry ingestion and fleet health portals",
      "Smart water, energy, and industrial sensor threshold alerting",
      "Remote firmware status tracking and predictive maintenance triggers",
      "Mobile companion apps for QR/BLE device commissioning and service logs",
    ],
    howItWorks: [
      { step: "01", title: "Protocol & Payload Design", detail: "Define secure MQTT/HTTPS schemas, device auth, and heartbeat intervals." },
      { step: "02", title: "Time-Series Ingestion", detail: "Stream high-frequency sensor readings into indexed time-series storage." },
      { step: "03", title: "Command & Alert Dashboards", detail: "Visualize live fleet maps, anomalies, and automated technician dispatch." },
    ],
    businessBenefits: [
      "Detects equipment faults early before customer downtime occurs",
      "Turns hardware products into recurring smart-service subscriptions",
      "Centralizes thousands of distributed field units in one live view",
    ],
    deliverables: ["MQTT Ingestion Broker", "Fleet Command Portal", "Alerting Engine", "Technician Mobile App"],
    technologies: ["MQTT", "Node.js", "TimescaleDB", "WebSockets", "AWS IoT", "React"],
    metric: { value: "<150ms", label: "Live Telemetry Ingestion Latency" },
    accent: "cyan",
  },
];

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  category: "Web & Mobile" | "IoT & Cloud" | "ERP & Enterprise" | "AI & Analytics";
  year: string;
  headline: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: { value: string; label: string }[];
  deliverables: string[];
  stack: string[];
  accentColor: string;
  mockupType: "sample-logistics" | "sample-iot" | "sample-erp" | "sample-ai" | "sample-finops" | "sample-energy";
}

export const caseStudies: CaseStudy[] = [
  {
    id: "sample-logistics",
    client: "Northstar Logistics (Sample)",
    industry: "Enterprise Fleet & Dispatch (Mock)",
    category: "Web & Mobile",
    year: "Sample 01",
    headline: "Unified Dispatch & Live Tracking Platform (Sample Case Study)",
    summary:
      "Placeholder case study demonstrating an end-to-end web portal and field-rider mobile application with live route tracking and SLA reporting.",
    challenge:
      "Manual spreadsheets and disconnected phone updates delayed regional dispatch handoffs and created visibility gaps.",
    solution:
      "Sample solution architecture featuring a real-time dispatch command portal paired with an offline-resilient mobile app and automated alerts.",
    impact: [
      { value: "40%+", label: "Sample Turnaround Lift" },
      { value: "99.4%", label: "Sample Scan Accuracy" },
      { value: "15+", label: "Sample Connected Hubs" },
    ],
    deliverables: ["Operations Web Portal", "Mobile Rider App", "Live Route Tracking", "Automated Reports"],
    stack: ["Next.js", "React Native", "Node.js", "PostgreSQL", "WebSockets"],
    accentColor: "#2563EB",
    mockupType: "sample-logistics",
  },
  {
    id: "sample-iot",
    client: "BlueWave Systems (Sample)",
    industry: "Connected Devices & Telemetry (Mock)",
    category: "IoT & Cloud",
    year: "Sample 02",
    headline: "IoT Device Telemetry Portal & Customer Service Hub (Sample)",
    summary:
      "Placeholder IoT project illustrating connected fleet monitoring, automated threshold alerting, and subscription service scheduling.",
    challenge:
      "Operators lacked real-time visibility into field unit health metrics and preventive maintenance intervals.",
    solution:
      "Sample MQTT telemetry ingestion backend streaming live sensor metrics to a clean operator & customer dashboard.",
    impact: [
      { value: "3x", label: "Sample Retention Lift" },
      { value: "60%", label: "Proactive Servicing" },
      { value: "24/7", label: "Live Fleet Telemetry" },
    ],
    deliverables: ["IoT Telemetry Dashboard", "Corporate Web Portal", "Service Ticket Engine", "Automated Alerts"],
    stack: ["Next.js", "MQTT", "TimescaleDB", "Tailwind CSS", "AWS"],
    accentColor: "#0D9488",
    mockupType: "sample-iot",
  },
  {
    id: "sample-erp",
    client: "Vertex Supply Co. (Sample)",
    industry: "Multi-Branch Distribution & ERP (Mock)",
    category: "ERP & Enterprise",
    year: "Sample 03",
    headline: "Custom Multi-Warehouse B2B ERP & Billing Suite (Sample)",
    summary:
      "Placeholder enterprise resource planning case study unifying dealer orders, stock allocation, credit controls, and invoicing.",
    challenge:
      "Legacy desktop billing software couldn't support field sales agents or real-time multi-warehouse inventory visibility.",
    solution:
      "Sample cloud-native custom ERP with role-based warehouse controls, dealer ledger sync, and one-click invoice generation.",
    impact: [
      { value: "70%", label: "Sample Cycle Speedup" },
      { value: "100%", label: "Inventory Sync Traceability" },
      { value: "300+", label: "Sample B2B Accounts" },
    ],
    deliverables: ["Custom Web ERP", "Dealer Order Portal", "Billing Engine", "Margin Analytics"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis"],
    accentColor: "#1D4ED8",
    mockupType: "sample-erp",
  },
  {
    id: "sample-ai",
    client: "MedCore Labs (Sample)",
    industry: "Document Intelligence & AI (Mock)",
    category: "AI & Analytics",
    year: "Sample 04",
    headline: "AI Document Intelligence & Intake Copilot (Sample)",
    summary:
      "Placeholder AI/ML case study showcasing automated document parsing and structured intake review with human-in-the-loop verification.",
    challenge:
      "Coordinators spent hours manually transcribing multi-page PDF forms into structured internal records.",
    solution:
      "Sample OCR + LLM extraction pipeline with confidence scoring, source citations, and role-based audit logging.",
    impact: [
      { value: "80%", label: "Sample Time Saved" },
      { value: "97%+", label: "Extraction Benchmark" },
      { value: "100%", label: "Human Audit Trail" },
    ],
    deliverables: ["AI Extraction API", "Review Workbench UI", "Audit Trail Engine"],
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    accentColor: "#0891B2",
    mockupType: "sample-ai",
  },
  {
    id: "sample-finops",
    client: "FinPulse Corp (Sample)",
    industry: "Financial Operations & Compliance (Mock)",
    category: "ERP & Enterprise",
    year: "Sample 05",
    headline: "Automated Reconciliation & Reporting Console (Sample)",
    summary:
      "Placeholder FinOps dashboard demonstrating automated ledger matching and exception flagging across payment gateways.",
    challenge:
      "Daily settlement checks across multiple processors required hours of manual spreadsheet reconciliation.",
    solution:
      "Sample rule-matching ingestion engine with instant variance flags and exportable compliance packs.",
    impact: [
      { value: "12m", label: "Sample Daily Close" },
      { value: "99.9%", label: "Ledger Traceability" },
      { value: "4", label: "Sample Gateway Feeds" },
    ],
    deliverables: ["Reconciliation Engine", "Controller Dashboard", "Audit Exports"],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "React", "AWS"],
    accentColor: "#4F46E5",
    mockupType: "sample-finops",
  },
  {
    id: "sample-energy",
    client: "GridSense Power (Sample)",
    industry: "Smart Energy & Industrial IoT (Mock)",
    category: "IoT & Cloud",
    year: "Sample 06",
    headline: "Distributed Microgrid Telemetry & Forecasting Console (Sample)",
    summary:
      "Placeholder energy IoT platform combining real-time inverter telemetry with ML load forecasting.",
    challenge:
      "Asset operators had no unified alert console when efficiency dropped across distributed commercial sites.",
    solution:
      "Sample edge-to-cloud telemetry stream with anomaly detection and automated field technician dispatch.",
    impact: [
      { value: "+14%", label: "Sample Yield Gain" },
      { value: "100+", label: "Sample Sites Monitored" },
      { value: "<2s", label: "Sample Alert Latency" },
    ],
    deliverables: ["IoT Telemetry Console", "ML Anomaly Pipeline", "Dispatch Alerts"],
    stack: ["Next.js", "Three.js", "Python", "TimescaleDB", "Kubernetes"],
    accentColor: "#059669",
    mockupType: "sample-energy",
  },
];

export interface ProductPlatform {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  stats: { label: string; value: string }[];
  badge: string;
}

export const products: ProductPlatform[] = [
  {
    id: "internship-portal",
    name: "Charvex Internship Portal",
    category: "Talent & Cohort Management",
    tagline: "Structured engineering mentorship, live sprint tracking, and portfolio evaluation.",
    description:
      "Built in-house to run Charvex Global LLP's technical internship cohorts—connecting interns with real client briefs, code reviews, milestone sign-offs, and mentor feedback.",
    features: [
      "Cohort onboarding, role tracks, and deliverable submission pipelines",
      "Real-time mentor feedback, rubric scoring, and Git PR verification",
      "Automated internship completion certificates and talent readiness index",
    ],
    stats: [
      { label: "Cohorts Managed", value: "12+" },
      { label: "Evaluation Rubrics", value: "Automated" },
    ],
    badge: "Talent Platform",
  },
  {
    id: "helpdesk-suite",
    name: "Charvex Helpdesk Suite",
    category: "Customer & IT Support",
    tagline: "SLA-driven omnichannel ticketing built for fast-moving service organizations.",
    description:
      "A lightweight, zero-bloat enterprise support desk with automated category routing, SLA countdown timers, and client-facing status portals.",
    features: [
      "Priority SLA escalation rules and smart team assignment",
      "Embedded client portal widget for instant ticket tracking",
      "Resolution analytics, CSAT capture, and knowledge-base linking",
    ],
    stats: [
      { label: "Response Routing", value: "<5 sec" },
      { label: "SLA Visibility", value: "100% Live" },
    ],
    badge: "Service Ops",
  },
  {
    id: "ai-assistant",
    name: "Charvex AI Assistant",
    category: "Enterprise AI Copilot",
    tagline: "Private RAG knowledge intelligence grounded strictly in your company data.",
    description:
      "An embeddable AI assistant that indexes internal documentation, ERP data, and product manuals with role-based permissions and verifiable source citations.",
    features: [
      "Zero-hallucination citation links back to source company documents",
      "Role-aware access control across HR, Engineering, and Sales data",
      "Multi-model routing across Gemini, OpenAI, and private endpoints",
    ],
    stats: [
      { label: "Source Citations", value: "Every Answer" },
      { label: "Data Isolation", value: "Tenant-Strict" },
    ],
    badge: "AI Copilot",
  },
  {
    id: "client-journey",
    name: "Charvex Client Journey",
    category: "Delivery Transparency",
    tagline: "Live milestone, staging preview, and approval hub for every Charvex engagement.",
    description:
      "Gives enterprise clients full visibility from discovery blueprint to production rollout—eliminating opaque status emails.",
    features: [
      "Interactive sprint roadmap with live staging URL previews",
      "One-click deliverable sign-off and change-request tracking",
      "Direct access to assigned architects, designers, and QA engineers",
    ],
    stats: [
      { label: "Sprint Clarity", value: "Real-Time" },
      { label: "Client Ownership", value: "100% IP" },
    ],
    badge: "Delivery OS",
  },
];

export interface PartnerItem {
  id: string;
  name: string;
  tier: string;
  domain: string;
  description: string;
  collaborationAreas: string[];
  accent: string;
  symbol: "orb" | "prism" | "helix";
}

export const partners: PartnerItem[] = [
  {
    id: "partner-1",
    name: "XXX Partner 1",
    tier: "Strategic Cloud & Infrastructure Partner",
    domain: "Enterprise Cloud & Edge Delivery",
    description:
      "Collaborating on resilient cloud-native deployments, automated DevSecOps pipelines, and high-availability global enterprise hosting.",
    collaborationAreas: ["Cloud Architecture", "Managed Kubernetes", "Disaster Recovery"],
    accent: "#2563EB",
    symbol: "orb",
  },
  {
    id: "partner-2",
    name: "XXX Partner 2",
    tier: "AI & Data Intelligence Partner",
    domain: "Applied Machine Learning & BI",
    description:
      "Jointly delivering predictive analytics, domain-tuned AI copilots, and modern data warehouse architectures for mid-market and enterprise clients.",
    collaborationAreas: ["Applied AI / RAG", "Data Pipelines", "Predictive Models"],
    accent: "#0D9488",
    symbol: "prism",
  },
  {
    id: "partner-3",
    name: "XXX Partner 3",
    tier: "Hardware & IoT Ecosystem Partner",
    domain: "Connected Sensors & Industrial Telemetry",
    description:
      "Integrating smart hardware sensors and edge gateways directly with Charvex cloud telemetry portals and mobile service suites.",
    collaborationAreas: ["Edge Gateways", "MQTT Telemetry", "Smart Fleet Ops"],
    accent: "#4F46E5",
    symbol: "helix",
  },
];

export interface TechItem {
  name: string;
  category: "Frontend & 3D" | "Backend & Data" | "AI & ML" | "Cloud & DevOps" | "Mobile & IoT";
  role: string;
  color: string;
  code: string;
}

export const technologies: TechItem[] = [
  { name: "Next.js 15", category: "Frontend & 3D", role: "App Router SSR, Edge & SEO Architecture", color: "#0A1628", code: "NX" },
  { name: "React 19", category: "Frontend & 3D", role: "Concurrent UI & Modular Component Systems", color: "#0284C7", code: "RC" },
  { name: "TypeScript", category: "Frontend & 3D", role: "End-to-End Type-Safe Enterprise Codebases", color: "#2563EB", code: "TS" },
  { name: "Three.js / WebGL", category: "Frontend & 3D", role: "Interactive 3D Scenes & Custom Shaders", color: "#0F172A", code: "3D" },
  { name: "Framer Motion", category: "Frontend & 3D", role: "Scroll-Linked Choreography & Spring Physics", color: "#7C3AED", code: "FM" },
  { name: "Tailwind CSS", category: "Frontend & 3D", role: "Tokenized Design Systems & Responsive Grids", color: "#06B6D4", code: "TW" },

  { name: "Node.js", category: "Backend & Data", role: "High-Concurrency API & Microservice Runtimes", color: "#16A34A", code: "ND" },
  { name: "Python / FastAPI", category: "Backend & Data", role: "Data Pipelines & High-Speed ML Endpoints", color: "#0D9488", code: "PY" },
  { name: "PostgreSQL", category: "Backend & Data", role: "ACID Relational & Timescale Telemetry Storage", color: "#1D4ED8", code: "PG" },
  { name: "GraphQL / REST", category: "Backend & Data", role: "Typed API Gateways & Client SDK Contracts", color: "#DB2777", code: "GQ" },
  { name: "Redis", category: "Backend & Data", role: "Sub-Millisecond Caching & Event Queues", color: "#DC2626", code: "RD" },

  { name: "PyTorch", category: "AI & ML", role: "Custom Deep Learning & Vision Models", color: "#EA580C", code: "PT" },
  { name: "TensorFlow", category: "AI & ML", role: "Production Inference & Edge ML Deployment", color: "#D97706", code: "TF" },
  { name: "LangChain & RAG", category: "AI & ML", role: "Enterprise Document Intelligence & Copilots", color: "#059669", code: "LC" },
  { name: "Gemini / OpenAI", category: "AI & ML", role: "Multimodal Reasoning & Structured Extraction", color: "#2563EB", code: "AI" },

  { name: "AWS & GCP", category: "Cloud & DevOps", role: "Multi-Region Cloud Compute, VPC & Storage", color: "#0284C7", code: "CL" },
  { name: "Docker", category: "Cloud & DevOps", role: "Immutable Reproducible Service Containers", color: "#2563EB", code: "DK" },
  { name: "Kubernetes", category: "Cloud & DevOps", role: "Auto-Scaling Container Orchestration", color: "#1D4ED8", code: "K8" },
  { name: "Terraform", category: "Cloud & DevOps", role: "Version-Controlled Infrastructure as Code", color: "#6D28D9", code: "TF" },
  { name: "GitHub Actions", category: "Cloud & DevOps", role: "Automated CI/CD Quality Gates & Rollouts", color: "#0F172A", code: "GA" },

  { name: "React Native", category: "Mobile & IoT", role: "Cross-Platform iOS & Android Business Apps", color: "#0284C7", code: "RN" },
  { name: "Flutter", category: "Mobile & IoT", role: "High-FPS Custom Mobile Brand Experiences", color: "#0369A1", code: "FL" },
  { name: "MQTT & IoT Core", category: "Mobile & IoT", role: "Low-Latency Device Telemetry & Fleet Sync", color: "#0D9488", code: "MQ" },
  { name: "Figma", category: "Frontend & 3D", role: "Collaborative UI/UX Prototyping & Design Tokens", color: "#E11D48", code: "FG" },
];

export interface JobOpening {
  id: string;
  title: string;
  department: "Engineering" | "AI & Data" | "Design" | "Cloud & DevOps" | "Internship";
  type: "Full-Time" | "Internship" | "Hybrid";
  location: string;
  experience: string;
  compensation: string;
  summary: string;
  description: string;
  eligibility: string[];
  skills: string[];
  responsibilities: string[];
}

export const jobOpenings: JobOpening[] = [
  {
    id: "senior-fullstack-nextjs",
    title: "Full-Stack Software Engineer (Next.js & Node.js)",
    department: "Engineering",
    type: "Full-Time",
    location: "[Office City — TBD] / Remote",
    experience: "2–4 Years",
    compensation: "Competitive + Performance Bonus",
    summary: "Architect and ship high-performance enterprise web applications, ERP modules, and client portals.",
    description:
      "We are looking for a product-minded Full-Stack Engineer who cares deeply about clean TypeScript architecture, sub-second page loads, and seamless user interfaces.",
    eligibility: [
      "B.E. / B.Tech / MCA in Computer Science or equivalent practical industry experience",
      "Strong portfolio of deployed production Next.js / React + backend systems",
      "Ability to collaborate directly with UI/UX designers and enterprise stakeholders",
    ],
    skills: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "REST / GraphQL"],
    responsibilities: [
      "Build modular, accessible frontend interfaces and scalable backend APIs",
      "Optimize Core Web Vitals, database queries, and caching layers",
      "Participate in architecture reviews, code quality checks, and sprint planning",
      "Mentor junior engineers and technical interns on best practices",
    ],
  },
  {
    id: "creative-3d-webgl-developer",
    title: "Frontend & Interactive 3D WebGL Developer",
    department: "Engineering",
    type: "Full-Time",
    location: "[Office City — TBD] / Hybrid",
    experience: "1–3 Years",
    compensation: "Competitive + Creative Studio Allowance",
    summary: "Craft smooth 60fps Three.js, shader, and scroll-choreographed interactive web experiences.",
    description:
      "Join our front-of-house engineering studio to build interactive 3D showcases, motion-rich corporate portals, and responsive design systems that stand out globally.",
    eligibility: [
      "Demonstrated live examples using Three.js, WebGL, GSAP, or Framer Motion",
      "Deep understanding of browser rendering pipelines and GPU performance budgets",
      "Strong eye for minimalist corporate typography, spacing, and visual polish",
    ],
    skills: ["Three.js", "React", "Framer Motion", "GLSL Shaders", "TypeScript", "CSS Architecture"],
    responsibilities: [
      "Develop interactive 3D hero scenes, parallax storytelling, and micro-interactions",
      "Ensure smooth performance across desktop, tablet, and mobile devices with graceful fallbacks",
      "Partner closely with UI/UX designers to translate Figma motion specs into crisp code",
    ],
  },
  {
    id: "ai-ml-engineer",
    title: "AI & Machine Learning Engineer",
    department: "AI & Data",
    type: "Full-Time",
    location: "[Office City — TBD] / Remote",
    experience: "1.5–4 Years",
    compensation: "Competitive + Research Grants",
    summary: "Design production RAG assistants, predictive forecasting pipelines, and computer vision services.",
    description:
      "Work on real-world enterprise intelligence problems—from automated document parsing and demand forecasting to grounded private AI copilots.",
    eligibility: [
      "Degree in Computer Science, Data Science, Mathematics, or proven ML production track record",
      "Hands-on experience deploying Python ML/LLM services via FastAPI & Docker",
      "Solid understanding of evaluation metrics, data hygiene, and prompt/model security",
    ],
    skills: ["Python", "PyTorch", "LangChain", "FastAPI", "PostgreSQL / pgvector", "Docker"],
    responsibilities: [
      "Build and evaluate RAG retrieval systems and structured extraction pipelines",
      "Train, benchmark, and deploy forecasting and classification models",
      "Collaborate with backend teams to integrate ML endpoints cleanly into web & ERP apps",
    ],
  },
  {
    id: "product-ui-ux-designer",
    title: "Senior UI/UX & Design Systems Designer",
    department: "Design",
    type: "Full-Time",
    location: "[Office City — TBD] / Hybrid",
    experience: "2–4 Years",
    compensation: "Competitive",
    summary: "Shape minimalist corporate interfaces, enterprise ERP workflows, and interactive motion systems.",
    description:
      "You will own end-to-end product design—from stakeholder discovery and wireframing to tokenized Figma component libraries and motion prototypes.",
    eligibility: [
      "Strong portfolio showcasing SaaS, ERP, or modern corporate digital products",
      "Mastery of Figma auto-layout, design tokens, and responsive grid systems",
      "Understanding of WCAG accessibility standards and modern web capabilities",
    ],
    skills: ["Figma", "Design Systems", "Prototyping", "UX Research", "Motion Direction", "Accessibility"],
    responsibilities: [
      "Lead user flows, information architecture, and high-fidelity interface design",
      "Maintain the Charvex multi-brand Figma token system and UI guidelines",
      "Conduct usability reviews on staging builds alongside frontend engineers",
    ],
  },
  {
    id: "devops-cloud-engineer",
    title: "Cloud & DevOps Automation Engineer",
    department: "Cloud & DevOps",
    type: "Hybrid",
    location: "[Office City — TBD] / Remote",
    experience: "2–5 Years",
    compensation: "Competitive",
    summary: "Automate cloud deployments, security hardening, and observability across client production clusters.",
    description:
      "Own infrastructure reliability for Charvex Global LLP and our enterprise clients—ensuring zero-downtime releases, automated backups, and strict security compliance.",
    eligibility: [
      "Hands-on experience managing production workloads on AWS or Google Cloud",
      "Proficiency with Docker, CI/CD pipelines, and Infrastructure as Code",
      "Strong troubleshooting instincts across networking, DNS, SSL, and databases",
    ],
    skills: ["AWS / GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux"],
    responsibilities: [
      "Architect Terraform modules and automated CI/CD release workflows",
      "Set up real-time monitoring, error alerting, and automated backup verification",
      "Conduct security audits, WAF configuration, and cloud cost optimization",
    ],
  },
  {
    id: "software-engineering-intern",
    title: "Software Engineering Intern (Web, 3D & Full-Stack)",
    department: "Internship",
    type: "Internship",
    location: "[Office City — TBD] / Remote",
    experience: "0–1 Year (Final Year / Fresh Graduate)",
    compensation: "Monthly Stipend + PPO Opportunity",
    summary: "Work alongside senior engineers on live corporate products, interactive UIs, and APIs.",
    description:
      "Our internship is not a passive classroom program—you will ship real features, write TypeScript and React code, learn Git workflows, and build production portfolio work.",
    eligibility: [
      "Final-year B.Tech / B.E. / BCA / MCA student or recent graduate",
      "Solid fundamentals in HTML, CSS, JavaScript/TypeScript, and React or Next.js",
      "Available for a minimum 3 to 6 month commitment with strong ownership mindset",
    ],
    skills: ["JavaScript / TypeScript", "React / Next.js", "Tailwind CSS", "Git & GitHub", "REST APIs"],
    responsibilities: [
      "Implement responsive UI components and interactive animations under mentor guidance",
      "Write clean, typed code and participate in daily standups and PR code reviews",
      "Assist with automated testing, SEO checks, and documentation",
    ],
  },
];

export const processStages = [
  {
    phase: "01",
    title: "Discovery & Strategic Blueprint",
    duration: "Week 1",
    summary: "Deep-dive stakeholder workshops to align business KPIs, technical constraints, sitemap architecture, and success metrics.",
    outputs: ["Product Requirement Blueprint", "Information Architecture & Sitemap", "Technical Risk & Stack Plan"],
  },
  {
    phase: "02",
    title: "UI/UX & 3D Interaction Prototyping",
    duration: "Weeks 2–3",
    summary: "Tokenized Figma design systems paired with interactive 3D motion storyboards so you experience the product before full build.",
    outputs: ["High-Fidelity Figma System", "Interactive Clickable Prototype", "Motion & 3D Direction Spec"],
  },
  {
    phase: "03",
    title: "Agile Core & Full-Stack Engineering",
    duration: "Weeks 4–7",
    summary: "Weekly shippable sprints building modular Next.js frontends, WebGL scenes, APIs, ERP databases, or AI pipelines.",
    outputs: ["Live Staging Environment", "Typed API & Database Layer", "Weekly Demo Checkpoints"],
  },
  {
    phase: "04",
    title: "QA, Security & Performance Audits",
    duration: "Week 8",
    summary: "Cross-device testing, Lighthouse speed tuning, OWASP security checks, and WCAG accessibility validation.",
    outputs: ["Cross-Browser & Mobile QA Report", "Core Web Vitals Benchmark", "Security & Auth Audit"],
  },
  {
    phase: "05",
    title: "Zero-Downtime Edge Deployment",
    duration: "Week 9",
    summary: "Production rollout with SSL, CDN edge caching, automated backups, telemetry dashboards, and clean IP handover.",
    outputs: ["Production Launch", "Monitoring & Alerting Setup", "Full Source Code & IP Handover"],
  },
  {
    phase: "06",
    title: "Continuous Care & Growth Iteration",
    duration: "Ongoing",
    summary: "Proactive SLA monitoring, feature sprints, SEO tuning, and model/infrastructure scaling as your business grows.",
    outputs: ["Monthly Health Reports", "Priority SLA Support", "Roadmap Feature Evolution"],
  },
];

export const milestones = [
  {
    year: "Stage 01",
    title: "Foundation & Engineering Vision (Confirm Year)",
    description: "Placeholder milestone: established to deliver enterprise-grade software with direct architect collaboration and zero agency bloat.",
  },
  {
    year: "Stage 02",
    title: "Enterprise Web & Custom ERP Practice",
    description: "Placeholder milestone: expanded into scalable web portals, business workflows, and modular enterprise systems.",
  },
  {
    year: "Stage 03",
    title: "Internship & Product Lab Launch",
    description: "Placeholder milestone: built internal platforms for structured technical mentorship, support ticketing, and delivery tracking.",
  },
  {
    year: "Stage 04",
    title: "Applied AI, IoT & 3D WebGL Studio",
    description: "Placeholder milestone: integrating machine learning pipelines, connected device telemetry, and interactive 3D web experiences.",
  },
  {
    year: "Stage 05",
    title: "Scaling Global Delivery (Current)",
    description: "Placeholder milestone: partnering with forward-looking organizations across web, mobile, AI, ERP, DevOps, and IoT.",
  },
];

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  content: string[];
}

export const blogArticles: BlogArticle[] = [
  {
    id: "3d-webgl-enterprise-performance",
    title: "Designing Interactive 3D Web Experiences Without Sacrificing Core Web Vitals",
    category: "3D & Web Engineering",
    readTime: "6 min read",
    date: "Sample Article 01",
    author: "Charvex Engineering Studio",
    excerpt:
      "How we balance WebGL shaders, scroll choreography, and strict Lighthouse performance budgets on light-themed corporate websites.",
    content: [
      "Interactive 3D on the web often fails when teams treat it as a heavy video replacement rather than an engineered GPU layer. At Charvex Global LLP, we keep WebGL scenes lightweight by using procedural geometry, instanced particles, and IntersectionObserver pause hooks.",
      "Whenever a 3D canvas scrolls out of the viewport, our render loop automatically suspends `requestAnimationFrame`, preserving battery life on mobile devices and keeping main-thread CPU free for smooth scrolling.",
      "Combined with Next.js server-rendered HTML, semantic headings, and crisp fallback typography, your brand delivers unmistakable technological sophistication without hurting SEO or conversion speed.",
    ],
  },
  {
    id: "custom-erp-vs-off-the-shelf",
    title: "When Growing Enterprises Outgrow Spreadsheets and Off-the-Shelf ERPs",
    category: "ERP & Operations",
    readTime: "5 min read",
    date: "Sample Article 02",
    author: "Charvex Architecture Group",
    excerpt:
      "Signs your operations team is losing margin to rigid SaaS licenses—and how modular custom ERPs pay for themselves.",
    content: [
      "Most mid-sized distributors and service enterprises hit a familiar wall: off-the-shelf ERPs force teams into unnatural workflows, while per-user licensing fees balloon as field staff and dealers join.",
      "A modular custom ERP focuses strictly on your high-leverage bottlenecks—multi-branch inventory, credit-limit approvals, automated GST invoicing, and real-time margin dashboards.",
      "Because you own the database and codebase outright, new integrations with logistics partners, IoT sensors, or BI tools take days instead of expensive vendor change requests.",
    ],
  },
  {
    id: "grounded-enterprise-rag",
    title: "Building Hallucination-Resistant Enterprise AI Assistants with Grounded RAG",
    category: "AI & Data Science",
    readTime: "7 min read",
    date: "Sample Article 03",
    author: "Charvex AI Lab",
    excerpt:
      "Practical patterns for permission-aware document indexing, citation enforcement, and continuous evaluation.",
    content: [
      "Generic chatbots rarely survive contact with real enterprise operations. Employees need answers backed by exact policy clauses, SKU specifications, or ticket histories—with zero fabricated numbers.",
      "Our Charvex AI Assistant architecture pairs hybrid semantic-plus-keyword retrieval with strict document-level ACL filtering before the prompt ever reaches an LLM.",
      "Every generated response surfaces clickable source references and runs against an automated golden-dataset regression suite prior to production updates.",
    ],
  },
  {
    id: "iot-telemetry-architecture",
    title: "From Sensor to Dashboard: Architecting Sub-Second IoT Fleet Portals",
    category: "IoT & Cloud",
    readTime: "5 min read",
    date: "Sample Article 04",
    author: "Charvex Cloud & IoT Team",
    excerpt:
      "Lessons from scaling connected purifier and energy monitoring fleets with MQTT, time-series indexing, and predictive alerts.",
    content: [
      "Connected hardware only creates lasting business value when field anomalies turn into timely service actions. Raw device pings must be validated, downsampled for charts, and evaluated against threshold rules in milliseconds.",
      "Using lightweight MQTT brokers paired with time-series PostgreSQL schemas, we help hardware brands transform one-time equipment sales into recurring smart-maintenance relationships.",
    ],
  },
];

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "Technologies", href: "/technologies" },
  { label: "Careers", href: "/careers" },
  { label: "Resources", href: "/resources" },
];
