/* ==========================================================================
   SINGLE SOURCE OF TRUTH — Arya S Portfolio & Résumé Data
   Confirmed decisions:
   - Email: aryasobha2608@outlook.com (no public phone number)
   - Revenue/customer-count figures (ARR, ~3,363 customers): omitted
   - Enterprise accounts: top 5 shown as crisp monochrome logos
   - Languages: English, Tamil, Hindi, French
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Arya S",
    firstName: "Arya",
    roleTitle: "Enterprise AI & Platform Product Work",
    greeting: "Hi, I’m Arya.",
    headlineLines: ["Enterprise AI", "Product Manager"],
    heroLead:
      "CSPO-certified with 4 years across Tech, UX, and PM at IBM. Turned research from 7 enterprise accounts into a signed-off MVP, 13 testable user stories, and a human-in-the-loop AI workflow.",
    aboutBio:
      "Product and UX professional with 4 years at IBM in B2B enterprise software, working across product discovery, UX design, requirements definition, and DevOps automation. I turn ambiguous customer pain into clear MVP scope, testable specifications, and human-in-the-loop AI workflows.",
    email: "aryasobha2608@outlook.com",
    linkedin: "https://www.linkedin.com/in/arya-sobha",
    credly: "https://www.credly.com/users/arya-s.a55e1495",
    medium: "https://medium.com/@aryasobha2608",
    location: "Kerala, India",
    openTo: "Product Owner / AI PM roles",
    certification: "CSPO · Scrum Alliance",
    certificationDates: "Aug 2026 – Aug 2028 (Active)",
    education: "B.Tech, Electronics & Communication Engineering · Sree Chitra Thirunal College of Engineering",
    languages: ["English", "Tamil", "Hindi", "French"],
    volunteering: "Mentor, IBM SkillsBuild Project-Based Learning (68 learning hours)",
    currently: "Open to Product Owner & AI PM roles · CSPO · IBM SkillsBuild mentor"
  },

  specSheet: [
    { label: "Name", value: "Arya S" },
    { label: "Target Roles", value: "Product Owner / AI PM" },
    { label: "Based in", value: "Kerala, India (Open to UAE)" },
    { label: "Certified", value: "CSPO · Scrum Alliance" },
    { label: "Experience", value: "4 years · IBM" },
    { label: "Languages", value: "English, Tamil, Hindi, French" }
  ],

  experience: [
    {
      period: "Jan 2024 – Oct 2026",
      role: "UX Designer & Product Associate",
      org: "IBM WebSphere Application Server (WAS)",
      note: "Discovery, PRD, BMAD spec & Carbon UX for WebSphere 10 AI.",
      isCurrent: true,
      bullets: [
        "Synthesized interviews across 7 enterprise accounts into 8 opportunity areas and 5 strategic pillars for Runtime Intelligence; found 5 of 7 accounts already used homegrown or AI-assisted observability.",
        "Extended the backlog with a 38-gap customer analysis spanning 11 enterprise accounts and delivered a 12-dimension AIOps benchmark (12-tool matrix) plus a Dynatrace Davis AI UX audit.",
        "Distilled 5+ source documents into one canonical BMAD SPEC.md with an append-only decision log, cutting requirements alignment from 6–8 weeks to days.",
        "Authored the 9-section WebSphere AI PRD, 6 epics, 13 user stories, 9 build-ready stories, and a 47-slide Design Story deck; secured written sign-off across 14 review cycles over 9 weeks (8/8 milestones)."
      ]
    },
    {
      period: "Oct 2022 – Dec 2023",
      role: "Product & Engineering Associate / DevOps",
      org: "IBM India Software Labs – IDAA",
      note: "RM Dashboard migration (REST/GraphQL), V8 tests & observability.",
      isCurrent: false,
      bullets: [
        "Led RM Dashboard migration from ZenHub to GitHub Projects using REST and GraphQL APIs, adding customized Kanban workflows across repositories.",
        "Designed V8 test cases across JCL, LOB, and AOT areas; built Python/Shell monitoring with Prometheus, Grafana, Docker, Kubernetes, and Jenkins.",
        "Served as Iteration Manager running sprint planning and retrospectives; documented reusable scripts and mentored a new teammate."
      ]
    },
    {
      period: "2026 – 2028",
      role: "Certified Scrum Product Owner (CSPO)",
      org: "Scrum Alliance · Active Credential",
      note: "Backlog prioritization, MVP slicing & stakeholder alignment.",
      isCurrent: false,
      bullets: []
    },
    {
      period: "B.Tech",
      role: "Electronics & Communication Engineering",
      org: "Sree Chitra Thirunal College of Engineering",
      note: "Thiruvananthapuram, India",
      isCurrent: false,
      bullets: []
    }
  ],

  skills: [
    "Product Discovery & JTBD",
    "MVP Scoping & Prioritization",
    "PRDs, Epics & Acceptance Criteria",
    "Roadmap & Dependency Mapping",
    "AI Evals, Guardrails & HITL",
    "Agentic AI & BMAD Specs",
    "Competitive & Gap Analysis",
    "North Star KPIs & GTM Framing",
    "Agile, Scrum & Backlog Grooming",
    "Stakeholder Alignment & Reviews",
    "Carbon UX & Prototyping",
    "APIs, MCP, SQL & Telemetry"
  ],

  blogs: [
    {
      platform: "Medium",
      tag: "Agentic AI · Product Specs",
      title: "From Agile to Agentic Agile: Why AI Agents Need a Shared Product Specification",
      summary:
        "Why loose prompting breaks down in multi-agent workflows, and how canonical SPEC.md documents, append-only decision logs, and clear acceptance criteria keep Analyst, PM, UX, Architect, and Developer agents aligned.",
      url: "https://medium.com/@aryasobha2608/from-agile-to-agentic-agile-why-ai-agents-need-a-shared-product-specification-3cdf22a81adf",
      cta: "Read on Medium ↗"
    }
  ],

  tools: [
    { abbr: "Fg", name: "Figma" },
    { abbr: "BM", name: "BMAD / Bob" },
    { abbr: "CB", name: "IBM Carbon" },
    { abbr: "wx", name: "watsonx.ai" },
    { abbr: "GH", name: "GitHub API" },
    { abbr: "K8", name: "Kubernetes" },
    { abbr: "Pr", name: "Prometheus" },
    { abbr: "Gr", name: "Grafana" }
  ],

  topAccounts: [
    { name: "JPMorgan Chase", id: "jpmc" },
    { name: "Wells Fargo", id: "wellsfargo" },
    { name: "Visa", id: "visa" },
    { name: "United", id: "united" },
    { name: "Mitsubishi", id: "mitsubishi" }
  ],

  marqueeInterests: [
    "PRODUCT DISCOVERY",
    "AGENTIC AI",
    "HUMAN-IN-THE-LOOP",
    "BMAD SPECS",
    "IBM CARBON",
    "MCP PROTOCOLS",
    "RUNTIME INTELLIGENCE",
    "DEVOPS AUTOMATION"
  ],

  bmadWorkflow: {
    title: "BMAD Multi-Agent Workflow",
    subtitle: "Structured context transfer across specialized product agents",
    agents: [
      { id: "analyst", name: "ANALYST AGENT", role: "Analyst", artifact: "Product Brief", accent: "#dbe6ee" },
      { id: "pm", name: "PM AGENT", role: "Product Manager", artifact: "PRD", accent: "#dde9dc" },
      { id: "ux", name: "UX AGENT", role: "UX Designer", artifact: "SPEC.md", highlightArtifact: true, accent: "#f0e1cf" },
      { id: "architect", name: "ARCHITECT AGENT", role: "Architect", artifact: "User Stories", accent: "#e4dced" },
      { id: "developer", name: "DEVELOPER AGENT", role: "Developer", artifact: "Code & Tests", accent: "#d9e8ea" }
    ],
    feedbackLog: {
      name: "DECISION LOG",
      note: "Append-only log",
      loopLabel: "Regenerates updated specification"
    }
  },

  metrics: [
    { value: "4 yrs", label: "IBM Enterprise Software" },
    { value: "7", label: "Discovery Accounts" },
    { value: "14", label: "Review Cycles" },
    { value: "8 / 8", label: "Milestones Met" },
    { value: "100", label: "Demo Attendees" }
  ],

  achievements: [
    {
      index: "01",
      tag: "People's Choice Award",
      title: "IBM QRadar Automated False Positive Detection (QSpy)",
      org: "IBM Developer Jumpstart Program · Team Lead",
      summary:
        "Led the QSpy data science model tackling enterprise alert fatigue: over 10,000 daily alerts with 52% false positives. Designed around ML classification, customizable thresholds, and real-time alerting, with a North Star target of 90% fewer false positives and up to 40% efficiency gain.",
      highlights: ["10,000+ daily alerts", "52% false positives", "90% reduction North Star"],
      link: "https://lnkd.in/p/gnh32CjS",
      linkLabel: "View LinkedIn post ↗"
    },
    {
      index: "02",
      tag: "Speaker Recognition",
      title: "Certificate of Appreciation: IBM SkillsBuild",
      org: "Micro Internship · Data Analytics using Python",
      summary:
        "Awarded a certificate of appreciation by IBM SkillsBuild for serving as a guest speaker in their Micro Internship on Data Analytics using Python, guiding learners on practical analytics workflows and problem framing.",
      highlights: ["IBM SkillsBuild", "Data Analytics", "Python"],
      link: "https://www.linkedin.com/company/ibm/",
      linkLabel: "IBM SkillsBuild ↗"
    },
    {
      index: "03",
      tag: "Mentorship",
      title: "Project-Based Learning Mentor",
      org: "IBM SkillsBuild PBL · 68 Learning Hours",
      summary:
        "Mentored student teams end-to-end on web development and data analytics projects. Ran structured review sessions, clarified scope, and helped learners ship working prototypes.",
      highlights: ["68 learning hours", "Student teams", "Web & Data"],
      link: "https://lnkd.in/p/g9t6Kn_g",
      linkLabel: "View LinkedIn post ↗"
    }
  ],

  credlyBadges: [
    {
      title: "Patterns Getting Started: Incubator",
      issuer: "IBM",
      issued: "Oct 2025",
      href: "https://www.credly.com/badges/70794470-ca72-49f1-a9f4-a965cbe718dd",
      img: "https://images.credly.com/images/03a1219a-511d-4318-8ce8-0d3c12d72cd1/Patterns-Getting-Started-Incubator.png"
    },
    {
      title: "Accessibility Foundations",
      issuer: "IBM",
      issued: "Oct 2025",
      href: "https://www.credly.com/badges/42328d9e-b0ca-43a2-a26e-5a888c26423a",
      img: "https://images.credly.com/images/a30d013b-c804-4fda-884d-3d4a0077b58d/image.png"
    },
    {
      title: "Patterns New Hires: Classroom",
      issuer: "IBM",
      issued: "Oct 2025",
      href: "https://www.credly.com/badges/8bac00cb-3b1f-410b-8975-b192a8f734c6",
      img: "https://images.credly.com/images/3e1c69f0-0cea-4434-ba9e-1fa2feb52ea3/image.png"
    },
    {
      title: "2025 IBMer watsonx Challenge",
      issuer: "IBM",
      issued: "Aug 2025",
      href: "https://www.credly.com/badges/03609bf7-3fb5-4e08-a975-93e4b914da21",
      img: "https://images.credly.com/images/d7c25044-d214-421c-bc32-9636a2420c14/2025-IBMer-watsonx-Challenge.png"
    },
    {
      title: "Product Discovery Certification",
      issuer: "Pendo",
      issued: "Aug 2025",
      href: "https://www.credly.com/badges/7f1b9ef3-c471-4a52-8bdc-4e9ae53b5857",
      img: "https://images.credly.com/images/c22b8e26-21aa-41e1-8aa1-d7574efcda96/blob"
    },
    {
      title: "Enterprise Design Thinking - Team Essentials for AI",
      issuer: "IBM",
      issued: "Mar 2025",
      href: "https://www.credly.com/badges/f1277129-b46b-46ee-8d6b-695aa780ffd6",
      img: "https://images.credly.com/images/09f644d1-eed2-4279-bc49-1e26cddc9d3d/Team_Essentials.png"
    },
    {
      title: "Product Management Academy Foundations",
      issuer: "IBM",
      issued: "Aug 2024",
      href: "https://www.credly.com/badges/021e690c-f612-4638-9211-d9b8b0b730cf",
      img: "https://images.credly.com/images/1a5ceeb1-f74f-4fdf-9ae9-6a722c8f2172/image.png"
    },
    {
      title: "IBM Xlence Advocate",
      issuer: "IBM",
      issued: "Jul 2024",
      href: "https://www.credly.com/badges/92579b04-7b28-4a9f-863e-b9880aa47d04",
      img: "https://images.credly.com/images/89aa0a29-526a-4aee-9167-1460e33bd77e/Xlence_Advocate_v2.png"
    },
    {
      title: "Introduction to IBM z/OS",
      issuer: "IBM",
      issued: "Jun 2024",
      href: "https://www.credly.com/badges/5a872900-4739-4a50-901d-45396b96044e",
      img: "https://images.credly.com/images/7bfcd4c3-3b81-41db-8396-12037b44fae7/image.png"
    },
    {
      title: "Product Management Essentials",
      issuer: "O'Reilly Media",
      issued: "Jun 2024",
      href: "https://www.credly.com/badges/252c67bd-6cf2-45e2-84b0-414ff6b39518",
      img: "https://images.credly.com/images/27d2a1cd-ddb5-45a1-a12c-adf1e4bb9675/9d51e204-98ef-4c62-b186-6923b12bf40c.png"
    },
    {
      title: "Security and Privacy by Design Foundations",
      issuer: "IBM",
      issued: "Apr 2024",
      href: "https://www.credly.com/badges/9ab88cae-9dd9-4a31-843f-1f78c6ef60b5",
      img: "https://images.credly.com/images/557dcbfb-065e-4971-8a9b-35fb91896ef5/Security-and-Privacy-by-Design-Foundational.png"
    },
    {
      title: "IBM Developer Jumpstart - Practitioner",
      issuer: "IBM",
      issued: "Feb 2024",
      href: "https://www.credly.com/badges/85f65766-9fc4-4373-bcc7-52e68d885eef",
      img: "https://images.credly.com/images/a65e1c69-32c0-4b7f-8222-3d3c340f252c/IBM-Developer-Jumpstart-Practitioner.png"
    },
    {
      title: "Data Analytics Essentials",
      issuer: "Cisco",
      issued: "Oct 2023",
      href: "https://www.credly.com/badges/6bbec5a2-5d6e-42e1-9caf-f287c34b86c5",
      img: "https://images.credly.com/images/1fdfeaeb-e61c-4450-bdfe-a07bd4e715df/image.png"
    },
    {
      title: "IBM Developer Jumpstart - Explorer",
      issuer: "IBM",
      issued: "Jun 2023",
      href: "https://www.credly.com/badges/03cfd8f2-7272-4997-98b4-f2946baf48ce",
      img: "https://images.credly.com/images/9fa05621-437d-44ba-8ea5-ecd611e5cde5/IBM-Developer-Jumpstart-Explorer.png"
    },
    {
      title: "Trustworthy AI and AI Ethics",
      issuer: "IBM",
      issued: "Jun 2023",
      href: "https://www.credly.com/badges/ece05522-db96-46c0-8e90-e362d6e2ac2d",
      img: "https://images.credly.com/images/817e6df0-5259-46a8-a739-fade09ea0a1d/Trustworthy-AI-and-AI-Ethics-Foundations.png"
    },
    {
      title: "IBM Agile Explorer",
      issuer: "IBM",
      issued: "May 2023",
      href: "https://www.credly.com/badges/895a1b8e-4c41-4ba4-a1c7-5527ef1dcc28",
      img: "https://images.credly.com/images/a972f054-be07-4845-85c7-95c8d11852f5/IBM-Agile-Explorer.png"
    },
    {
      title: "IBM Cloud Essentials",
      issuer: "IBM",
      issued: "May 2023",
      href: "https://www.credly.com/badges/87961a07-a5de-47b1-9152-1a90e269599f",
      img: "https://images.credly.com/images/7d768acf-ce3c-4a05-9778-a5013b1211c9/blob"
    },
    {
      title: "Enterprise Design Thinking Practitioner",
      issuer: "IBM",
      issued: "Nov 2022",
      href: "https://www.credly.com/badges/e0a5a685-81ae-4b64-b930-5642a9302617",
      img: "https://images.credly.com/images/bc08972c-3c7d-4b99-82a0-c94bcca36674/Badges_v8-07_Practitioner.png"
    }
  ],

  caseStudies: [
    {
      index: "01.",
      slug: "runtime-decision-fix-handoff-roadmap",
      kicker: "Enterprise AI / MVP Scope",
      shortTitle: "Runtime Intelligence",
      title: "Runtime Intelligence & Fix Handoff Roadmap",
      tagline:
        "Identified where incident response could add value alongside customers' existing observability tools.",
      role: "PM + UX",
      duration: "9 weeks",
      output: "5 pillars · 38 gaps",
      image: "assets/img/work/work-01.png",
      diagramType: "handoff",
      category: "Strategy",
      type: "Discovery & Roadmap",
      readTime: "4 min read",
      metrics: [
        { value: "5 / 7", label: "Accounts already had AI/observability" },
        { value: "38", label: "Customer gaps synthesized across 11 accounts" },
        { value: "5", label: "Strategic Runtime Intelligence pillars" }
      ],
      evidence: [
        { label: "Discovery Finding", detail: "5 of 7 interviewed enterprise accounts already operated homegrown or third-party AIOps stacks, so replacing them was a non-starter." },
        { label: "Strategic Choice", detail: "Positioned Runtime Intelligence to complement existing alerts via read-only MCP connectors and IBM L2 diagnostic playbooks." },
        { label: "Handoff Value", detail: "Mapped sequencing and integration dependencies across a proposed 6-month roadmap with Product and Engineering." }
      ],
      roadmap: {
        v1: { title: "Phase 1 · MVP", badge: "Ship First", items: [{ name: "Read-only signal ingestion", why: "Zero production write risk" }, { name: "Evidence-backed RCA", why: "Builds operator trust" }, { name: "L2 handoff bundle", why: "Targets 45+ min manual effort" }] },
        v11: { title: "Phase 1.1", badge: "Expand", items: [{ name: "MCP client integrations", why: "Connect existing AI workflows" }, { name: "Custom doc upload", why: "Customer-specific playbooks" }] },
        v12: { title: "Phase 1.2", badge: "Scale", items: [{ name: "Reusable skill capture", why: "Turn verified fixes into assets" }, { name: "Cross-account benchmarks", why: "Noise suppression" }] },
        cut: { title: "Deferred", badge: "Out of V1", items: [{ name: "Autonomous auto-remediation", why: "High live-incident risk" }, { name: "Replacing existing APM tools", why: "Already embedded in enterprise stacks" }] }
      },
      flowSteps: [
        { step: "01. Detect", detail: "Anomaly arrives from existing customer monitoring or dashboard alerts." },
        { step: "02. Correlate", detail: "Read-only MCP pulls logs, heap/javacore data, and config diffs." },
        { step: "03. Approve", detail: "Administrator reviews cited evidence and approves any next step." },
        { step: "04. Capture", detail: "Verified fixes save as reusable skills and L2 escalation bundles." }
      ],
      challenge: "Enterprise WebSphere teams already ran Dynatrace, Datadog, Splunk, or internal tooling. Building a competing observability suite would duplicate effort and stall adoption.",
      approach: [
        "Synthesized 7 enterprise interviews (38 operational gaps) and a 94-respondent Java 8 EOS survey. 73% rated workloads critical, and 4 of 7 had hard BYO-LLM governance blocks.",
        "Benchmarked AIOps tools across 12 dimensions plus a Dynatrace Davis AI UX audit, pinpointing WAS-specific JVM diagnostics and wsadmin scripts as the moat.",
        "Extended the backlog with a 38-gap customer analysis across 11 accounts and aligned Product & Engineering on Phase 1 (complement) vs Phase 2 (RI execution & skill learning)."
      ],
      result: "Shifted product direction from 'replace observability' to 'complement existing workflows with WAS-specific L2 diagnostics and human-controlled handoff.' Defined the North Star: investigations resolved without IBM support escalation, per active customer, per month.",
      quotes: [
        { text: "If I cannot verify it, I cannot trust it and I cannot act on it.", role: "SRE Lead · Enterprise E-Commerce (Spring Boot / K8s)" },
        { text: "By the time we do a thread dump, the problem has gone or vanished.", role: "SRE Lead · Data Platform (Java / K8s)" },
        { text: "I want it where I already am, in the Admin Console. If it is somewhere else I won’t use it.", role: "Platform Engineer · Airline (WAS ND 90%, Liberty EKS)" },
        { text: "The default window is 24 hours, but issues can develop over days or weeks. By the time an alert fires, the earlier signal is gone.", role: "Observability Engineer · E-Commerce" }
      ],
      reflection: "Earlier in discovery, I would have separated 'problem detection' from 'customer business impact' sooner. Two accounts lost 3–4 hours just querying SQL tables to identify affected customers before JVM diagnosis even started. Making business-impact correlation visible in the initial prioritization matrix saved two late review cycles.",
      economics: {
        volumeLabel: "Monthly Incidents Investigated",
        rateLabel: "Share Assisted by Pre-built Playbooks",
        defaultMonthlyTickets: 2400,
        defaultResolutionRate: 35,
        costPerHumanTicket: 42,
        aiCostPerTicket: 1.4
      },
      metadata: [
        { label: "Role", value: "UX Designer & Product Associate" },
        { label: "Artifacts", value: "Research synthesis, 12-tool matrix, 38-gap backlog" },
        { label: "Context", value: "IBM WebSphere Application Server (Confidential details omitted)" }
      ]
    },
    {
      index: "02.",
      slug: "enterprise-runtime-ai-investigator",
      kicker: "Enterprise AI / Requirements",
      shortTitle: "WebSphere 10 AI",
      title: "WebSphere 10 AI Problem Investigation",
      tagline:
        "Translated customer needs into MVP priorities and testable requirements across 14 design review cycles.",
      role: "Lead UX / PM",
      duration: "9 weeks",
      output: "PRD · 6 epics · 13 stories",
      image: "assets/img/work/work-02.png",
      diagramType: "investigator",
      category: "AI Product",
      type: "0→1 Product Definition",
      readTime: "5 min read",
      metrics: [
        { value: "9-part", label: "WebSphere AI PRD + 6 epics, 13 stories" },
        { value: "14", label: "Design review cycles to sign-off" },
        { value: "8 / 8", label: "Workstream milestones achieved" }
      ],
      evidence: [
        { label: "2-Panel Live Canvas", detail: "Embedded investigation and AI panel inside the WAS Admin Console, avoiding infrastructure re-architecture." },
        { label: "Human-in-the-Loop Gate", detail: "Hard approval gate and risk annotations on every recommended action; zero silent auto-writes." },
        { label: "One-Click L2 Handoff", detail: "Auto-packages diagnostic context and citations, targeting 45+ minutes of manual MustGather/PMR prep." }
      ],
      roadmap: {
        v1: { title: "CAP-1 to CAP-4", badge: "Core MVP", items: [{ name: "Agentic Monitoring", why: "Surface high-signal anomalies" }, { name: "Agentic Response (RCA)", why: "Cited root-cause hypotheses" }, { name: "Investigation Lifecycle", why: "Persistent session state" }] },
        v11: { title: "CAP-5 to CAP-6", badge: "Support", items: [{ name: "IBM Support Ticket Assist", why: "One-click L2 escalation" }, { name: "Custom Doc Upload", why: "Internal runbooks grounded" }] },
        v12: { title: "CAP-7", badge: "Scripting", items: [{ name: "wsadmin Script Generation", why: "Previewed before execution" }, { name: "Prompt pills & confidence", why: "Explainable JVM diagnostics" }] },
        cut: { title: "Cut in Review", badge: "Scoped Out", items: [{ name: "Shared multi-editing", why: "Deferred after 14 review cycles" }, { name: "Auto-apply prod patches", why: "Failed enterprise trust bar" }] }
      },
      flowSteps: [
        { step: "01. Signals", detail: "Metrics, heap dumps, thread deadlocks, logs, and config diffs via read-only MCP." },
        { step: "02. AI Engine", detail: "Multi-source correlation produces ranked hypotheses with cited evidence." },
        { step: "03. HITL Gate", detail: "Administrator verifies source, confidence score, and risk before approving." },
        { step: "04. Output", detail: "Generates wsadmin script, L2 support bundle, and full audit log." }
      ],
      challenge: "During live production incidents, administrators distrust black-box AI recommendations and cannot risk unverified changes on mission-critical runtimes.",
      approach: [
        "Owned end-to-end design across all 7 lifecycle stages: Discovery, Synthesis, IA, Flows, Execution, Rationale, and Playback.",
        "Authored the 9-section PRD, 6 epics, 13 user stories, 10 functional + 4 non-functional requirements, and 9 build-ready developer stories.",
        "Led 14 review cycles including the formal Sept 23 mid-point review aligning on persistent-state architecture."
      ],
      result: "Cut shared multi-editing and zero-touch auto-remediation from V1 across 14 review cycles to ship an auditable, evidence-backed Phase 1 RCA workflow. Secured written sign-off from Product Management and Engineering leadership (8/8 milestones, 12/12 binary performance standards).",
      successMetrics: [
        { metric: "SM-1 · Diagnostic MTTR", target: "< 10 min (from 4.2 hrs)", note: "Time from anomaly trigger to root-cause hypothesis with cited source evidence." },
        { metric: "SM-2 · Pre-Crash Capture Rate", target: "> 90% of crashes", note: "Diagnostic state preserved before OOM/kill events on instrumented JVM pods." },
        { metric: "SM-3 · Handover Efficiency", target: "< 2 min (80% cut)", note: "Time to compile and dispatch structured Jira / IBM Support Must-Gather bundle." },
        { metric: "SM-4 · False Alarm Suppression", target: "> 75% reduction", note: "Alert noise suppressed during scheduled high-traffic business on-sale windows." },
        { metric: "SM-C1 · Guardrail Overhead", target: "< 2.5% CPU / < 3% RAM", note: "Counter-metric: diagnostic telemetry probe resource consumption under peak load.", guardrail: true },
        { metric: "SM-C2 · Zero Hallucination", target: "100% Verified", note: "Counter-metric: zero diagnostic assertions shown without verifiable source citations.", guardrail: true }
      ],
      prdStories: [
        {
          id: "Story 1.1 · Epic 1",
          priority: "P0",
          title: "Predictive Anomaly Trigger for Pre-OOM Capture",
          story: "As an SRE, I want early JVM allocation trends to trigger dump capture 120s before container kill, so forensic memory is preserved.",
          ac: "Autonomous capture triggers before OOMKill in 100% of test runs and completes within ephemeral pod memory limits."
        },
        {
          id: "Story 1.2 · Epic 1",
          priority: "P0",
          title: "Adaptive Flight Recorder (JFR) Sidecar",
          story: "As a DevOps Engineer, I want passive (<1% CPU) JFR profiling that captures circular buffers only during p95 latency spikes.",
          ac: "Baseline overhead < 1.0%; latency spike triggers 60s JFR buffer persistence within 3 seconds."
        },
        {
          id: "Story 6.1 · Epic 6",
          priority: "P1",
          title: "Air-Gapped Inference & BYOM Gateway",
          story: "As a Security Officer, I want local/VPC inference (watsonx, Bedrock, Copilot) with local PII sanitization so zero data leaves our perimeter.",
          ac: "Zero external egress; scrubs 100% of passwords, API keys, and IPs via local NER/regex filters."
        },
        {
          id: "Story 6.2 · Epic 6",
          priority: "P1",
          title: "In-Situ Admin Console Widget & Shared Token Cache",
          story: "As a WAS Admin, I want native UI embedding inside the Admin Console and a shared cache to stop redundant token spend.",
          ac: "Embedded Admin Console drawer; identical team inquiries return cached findings with 0 new tokens spent."
        }
      ],
      reflection: "If I ran this workstream again, I would lock the AI evaluation rubric (golden JVM failure set, citation-check threshold, and per-session token cap, after one customer lost $80 in a single unguarded MCP session) BEFORE iterating on UI flows. Defining evals alongside discovery prevents late-stage scope churn.",
      economics: {
        volumeLabel: "Monthly L2 Escalations",
        rateLabel: "Share Deflected / Accelerated",
        defaultMonthlyTickets: 1800,
        defaultResolutionRate: 40,
        costPerHumanTicket: 55,
        aiCostPerTicket: 1.8
      },
      metadata: [
        { label: "Timeline", value: "Aug 2026 – Oct 2026 (9 weeks)" },
        { label: "Capabilities", value: "CAP-1 through CAP-7" },
        { label: "Design System", value: "IBM Carbon + Explainability Patterns" }
      ]
    },
    {
      index: "03.",
      slug: "was-ai-story-studio",
      kicker: "AI Prototyping",
      shortTitle: "WAS AI Studio",
      title: "WAS AI Story Studio & Executive Playback",
      tagline:
        "Explored how AI could support WebSphere workflows through interactive prototyping and scenario reviews.",
      role: "UX & Builder",
      duration: "14 cycles",
      output: "Story app · 47 slides",
      image: "assets/img/work/work-03.png",
      artifactImage: "assets/img/was-ai-story-studio.jpg",
      artifactAlt: "WAS AI Story Studio web app interface showing user stories table with MVP scope, priority, and review status",
      artifactCaption: "Real built artifact: WAS AI Story Studio (IBM Carbon web app), used during 14 stakeholder review cycles to track In MVP vs Out of MVP stories, priorities, and review status.",
      diagramType: "bmad",
      category: "Prototyping",
      type: "Stakeholder Alignment",
      readTime: "3 min read",
      metrics: [
        { value: "47", label: "Slides in executive Design Story deck" },
        { value: "20", label: "Slides in Research Findings deck" },
        { value: "100", label: "Community Day attendees reached" }
      ],
      evidence: [
        { label: "Interactive Playback", detail: "Built WAS AI Story Studio so stakeholders could click through live trade-offs instead of reading static specs." },
        { label: "Review Cadence", detail: "Delivered 9/9 weekly work logs and 14 meeting recaps (each within 24 hours) with 100% sync attendance." },
        { label: "Community Demo", detail: "Prepared interactive deployment and skill-creation demo narrative presented to 100 WebSphere administrators." }
      ],
      roadmap: {
        v1: { title: "Story Studio", badge: "Built", items: [{ name: "Clickable incident scenarios", why: "Faster executive decisions" }, { name: "Trade-off annotations", why: "Visible scope choices" }] },
        v11: { title: "Exec Decks", badge: "Delivered", items: [{ name: "47-slide Design Story", why: "End-to-end rationale" }, { name: "20-slide Research Findings", why: "Evidence grounding" }] },
        v12: { title: "Community Day", badge: "Presented", items: [{ name: "Admin demo narrative", why: "100 live attendees" }] },
        cut: { title: "Avoided", badge: "Skipped", items: [{ name: "Static slide-only reviews", why: "Hides interaction states" }] }
      },
      flowSteps: [
        { step: "01. Frame", detail: "Turn customer quotes and open questions into concrete user scenarios." },
        { step: "02. Prototype", detail: "Build clickable Carbon flows with realistic JVM failure states." },
        { step: "03. Review", detail: "Run structured stakeholder reviews capturing decisions within 24h." },
        { step: "04. Align", detail: "Secure written sign-off before engineering sprint commitment." }
      ],
      challenge: "Cross-functional stakeholders struggled to evaluate AI edge cases, confidence scores, and scope cuts from flat documents alone.",
      approach: [
        "Built an interactive Story Dashboard & Story Studio web app for live scenario exploration.",
        "Paired every prototype screen with explicit decision rationale, open questions, and review history.",
        "Translated the design story into a Community Day demo narrative for WebSphere administrators."
      ],
      result: "Shortened review alignment cycles and kept Product, UX, and Engineering working from a single shared picture of the product.",
      economics: {
        volumeLabel: "Quarterly Stakeholder Reviews",
        rateLabel: "Alignment Cycles Saved",
        defaultMonthlyTickets: 500,
        defaultResolutionRate: 50,
        costPerHumanTicket: 120,
        aiCostPerTicket: 2.0
      },
      metadata: [
        { label: "Deliverables", value: "Story Studio app, 47-slide & 20-slide decks" },
        { label: "Cadence", value: "9 weekly logs · 14 recaps (<24h)" },
        { label: "Audience", value: "IBM PM, Engineering & 100 admins" }
      ]
    },
    {
      index: "04.",
      slug: "bmad-spec-driven-workflow",
      kicker: "Spec-Driven Delivery",
      shortTitle: "BMAD Workflow",
      title: "From Agile to Agentic Agile (BMAD Spec Workflow)",
      tagline:
        "Built an AI-assisted workflow that carries product requirements into implementation and testing.",
      role: "AI Workflow",
      duration: "6–8 wks → days",
      output: "SPEC.md · 9 stories",
      image: "assets/img/work/work-04.png",
      diagramType: "bmad",
      category: "Agentic AI",
      type: "Spec-Driven Process",
      readTime: "4 min read",
      metrics: [
        { value: "6–8 wk → d", label: "Requirements alignment compressed" },
        { value: "5+", label: "Source docs unified into one SPEC.md" },
        { value: "0", label: "Requirement collisions logged" }
      ],
      evidence: [
        { label: "Single Source of Truth", detail: "Analyst, PM, UX, Architect, and Developer agents pass structured artifacts instead of loose prompts." },
        { label: "Append-Only Decision Log", detail: "Every review change appends to the log and regenerates SPEC.md, preserving full audit history." },
        { label: "Developer Guardrails", detail: "Produces 9 build-ready stories with explicit acceptance criteria and bounded MCP tool access." }
      ],
      roadmap: {
        v1: { title: "Discovery Agents", badge: "Brief → PRD", items: [{ name: "Analyst Agent", why: "Product Brief from research" }, { name: "PM Agent", why: "PRD & non-goals" }] },
        v11: { title: "Spec Core", badge: "Canonical", items: [{ name: "UX Agent → SPEC.md", why: "Unified living specification" }, { name: "Decision Log", why: "Append-only traceability" }] },
        v12: { title: "Delivery Agents", badge: "Build", items: [{ name: "Architect Agent", why: "Stories & dependencies" }, { name: "Developer Agent", why: "Code, tests & feedback" }] },
        cut: { title: "Eliminated", badge: "Replaced", items: [{ name: "Ad-hoc prompt drift", why: "Causes brittle AI output" }] }
      },
      flowSteps: [
        { step: "01. Analyst → PM", detail: "Distills interviews, surveys & benchmarks into Brief and PRD." },
        { step: "02. UX → SPEC.md", detail: "Produces one canonical spec separating facts from open questions." },
        { step: "03. Arch → Dev", detail: "Generates testable stories, acceptance criteria, and code & tests." },
        { step: "04. Decision Log", detail: "Appends review updates and regenerates SPEC.md cleanly." }
      ],
      challenge: "Fragmented documents (surveys, investment pitch, competitive grids, architecture notes) caused repeated misunderstandings across teams and AI assistants.",
      approach: [
        "Distilled 5+ heterogeneous source docs into one canonical SPEC.md backed by an append-only decision log.",
        "Structured context handoffs across 5 specialized BMAD agents: Analyst, PM, UX, Architect, and Developer.",
        "Used IBM Bob and BMAD patterns to output build-ready stories with testable guardrails."
      ],
      result: "Compressed requirements alignment from 6–8 weeks down to days with zero requirement collisions.",
      economics: {
        volumeLabel: "Specs Reviewed per Quarter",
        rateLabel: "Rework Reduction",
        defaultMonthlyTickets: 1200,
        defaultResolutionRate: 60,
        costPerHumanTicket: 65,
        aiCostPerTicket: 1.2
      },
      metadata: [
        { label: "Tooling", value: "IBM Bob · BMAD spec-driven development" },
        { label: "Pipeline", value: "Analyst · PM · UX · Architect · Developer" },
        { label: "Artifact", value: "Canonical SPEC.md + Append-Only Log" }
      ]
    },
    {
      index: "05.",
      slug: "additional-platform-works",
      kicker: "Platform / DevOps / ML",
      shortTitle: "Additional Works",
      title: "DevOps Dashboard, QRadar ML & Kafka Agent Mesh",
      tagline:
        "RM Dashboard migration (REST/GraphQL), QRadar false-positive ML concept, and Kafka 4.2 SRE proof of concept.",
      role: "DevOps / PM",
      duration: "15 months+",
      output: "Dashboards · V8 · PoC",
      image: "assets/img/work/work-05.png",
      diagramType: "handoff",
      category: "Platform",
      type: "Engineering & Explorations",
      readTime: "4 min read",
      metrics: [
        { value: "~20%", label: "Lower analyst response time (QRadar concept)" },
        { value: "3 areas", label: "V8 test suites: JCL, LOB, AOT" },
        { value: "4-agent", label: "Kafka 4.2 KRaft SRE loop applied to WAS" }
      ],
      evidence: [
        { label: "RM Dashboard Migration", detail: "Replaced ZenHub dependencies with GitHub REST & GraphQL APIs, adding customized Kanban visibility across repos." },
        { label: "QRadar SIEM ML Concept", detail: "Framed false-positive detection problem, value proposition, and North Star metric around analyst investigation effort." },
        { label: "Kafka Agent Mesh SRE PoC", detail: "Adapted a 4-agent Monitor-Reason-Act-Learn loop with least-privilege tool gating and noise suppression." }
      ],
      roadmap: {
        v1: { title: "DevOps Tooling", badge: "Shipped", items: [{ name: "GitHub Projects migration", why: "REST & GraphQL automation" }, { name: "Prometheus & Grafana", why: "Service & pipeline visibility" }] },
        v11: { title: "Quality & Process", badge: "Delivered", items: [{ name: "V8 JCL / LOB / AOT tests", why: "Closed coverage gaps" }, { name: "Iteration Manager", why: "Sprint planning & retros" }] },
        v12: { title: "AI Explorations", badge: "Concept/PoC", items: [{ name: "QRadar false-positive ML", why: "~20% faster response" }, { name: "Kafka Agent Mesh SRE", why: "Least-privilege gating" }] },
        cut: { title: "Non-Goals", badge: "Bounded", items: [{ name: "Manual status spreadsheets", why: "Replaced by live dashboards" }] }
      },
      flowSteps: [
        { step: "01. Migrate", detail: "Reworked legacy ZenHub dashboard onto GitHub REST & GraphQL APIs." },
        { step: "02. Monitor", detail: "Instrumented Python/Shell pipelines with Prometheus & Grafana." },
        { step: "03. Frame ML", detail: "Scoped QRadar false-positive detection with measurable North Star metric." },
        { step: "04. Adapt Loop", detail: "Brought Monitor-Reason-Act-Learn guardrails into WAS AI." }
      ],
      challenge: "Release teams lacked unified visibility across repositories, while security/SRE analysts faced chronic alert fatigue from noisy false positives.",
      approach: [
        "Led the RM Dashboard migration from ZenHub to GitHub Projects with automated Kanban workflows.",
        "Built Python and Shell automation using Docker/Podman, Kubernetes, Jenkins, Prometheus, and Grafana.",
        "Defined the QRadar ML concept and adapted Kafka 4.2 SRE agent-gating patterns to reduce alert fatigue."
      ],
      result: "Established the hands-on technical foundation that directly informed Arya's enterprise AI product decisions and engineering credibility.",
      economics: {
        volumeLabel: "Monthly Security / SRE Alerts",
        rateLabel: "False-Positive Noise Reduced",
        defaultMonthlyTickets: 5000,
        defaultResolutionRate: 30,
        costPerHumanTicket: 18,
        aiCostPerTicket: 0.35
      },
      metadata: [
        { label: "Team", value: "IBM India Software Labs – IDAA" },
        { label: "Stack", value: "Python, REST/GraphQL, K8s, Prometheus, Grafana" },
        { label: "Extras", value: "SkillsBuild Mentor (68 learning hours)" }
      ]
    }
  ]
};
