export interface Project {
  id: string;
  title: string;
  tagline: string;
  tags: string[];
  problem: string;
  approach: string;
  implementation: string;
  keyInsight: string;
  link?: string;
  linkLabel?: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  accent: "cyan" | "purple" | "teal";
  skills: Skill[];
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface ResearchNode {
  id: string;
  label: string;
  description: string;
  group: number;
}

export interface ResearchLink {
  source: string;
  target: string;
}

export interface WorkEntry {
  period: string;
  title: string;
  company: string;
  location: string;
  points: string[];
}

export const projects: Project[] = [
  {
    id: "llm-metamodeling-mcp",
    title: "LLM-Based Metamodeling via MCP",
    tagline:
      "Bridging LLMs and modeling platforms for human-AI co-creation",
    tags: ["LLM", "Metamodeling", "MCP", "Research"],
    problem:
      "Metamodeling platforms require deep technical expertise, shutting out non-expert users who could benefit from creating domain-specific modeling languages.",
    approach:
      "Designed and implemented an MCP server to connect large language models with the MM-AR metamodeling platform, enabling natural language interaction with formal modeling tools.",
    implementation:
      "Built a Model Context Protocol server that translates natural language instructions into metamodeling operations, allowing users to create domain-specific languages and model instances conversationally.",
    keyInsight:
      "LLMs can serve as interactive partners in model creation when given structured protocol access to modeling platforms, dramatically lowering the barrier to formal system design.",
    link: "https://github.com/ProTech001/mmar-mcp-server",
  },
  {
    id: "xai-analysis",
    title: "Explainable AI: LIME vs SHAP",
    tagline:
      "Critical analysis of interpretability techniques for ML models",
    tags: ["XAI", "AI", "HCI"],
    problem:
      "Machine learning models are often black boxes, and popular explanation methods like LIME and SHAP have unexamined strengths and failure modes.",
    approach:
      "Conducted a systematic critical analysis evaluating how LIME and SHAP support or hinder human understanding and trust in AI systems.",
    implementation:
      "Comparative evaluation using benchmark datasets, analyzing explanation fidelity, consistency, and the impact on human decision-making processes.",
    keyInsight:
      "Effective explainability is not just about technical accuracy of explanations but about whether they actually improve human understanding and appropriate trust in AI decisions.",
  },
  {
    id: "raha-error-detection",
    title: "Raha: Configuration-Free Error Detection",
    tagline:
      "Data Science seminar on automated data cleaning with machine learning",
    tags: ["Data", "ML", "Research"],
    problem:
      "Traditional error detection systems need heavy manual configuration and labeled data, and they struggle to keep up with large, changing datasets.",
    approach:
      "Analyzed Raha's machine learning pipeline and compared it with HoloDetect, Baran, and Uni-Detect, focusing on how configuration-free systems reduce expert effort while remaining accurate.",
    implementation:
      "Studied Raha's nine-step workflow — feature vectors, sampling, clustering, label propagation, and multi-strategy detection (outliers, patterns, rules, and knowledge bases) — and worked with the open-source Raha system.",
    keyInsight:
      "Automated data cleaning works best when machine learning handles configuration and scale, while a small amount of targeted human labeling keeps accuracy high across new datasets.",
    link: "/Raha_Error_Detection_Seminar.pdf",
    linkLabel: "Read seminar report",
  },
  {
    id: "student-exchange",
    title: "Sustainable Student Property Exchange",
    tagline:
      "User-centered platform for sustainable student housing exchange",
    tags: ["HCI", "UCD", "Design"],
    problem:
      "Students face fragmented, inefficient housing exchange processes, often leading to waste and missed opportunities for sustainable property reuse.",
    approach:
      "Applied user-centered design principles including stakeholder analysis, prototyping, and usability testing to design an intuitive exchange platform.",
    implementation:
      "Interactive prototype with user flows designed for diverse users, incorporating accessibility considerations and iterative usability refinements.",
    keyInsight:
      "Designing for sustainability requires understanding not just user tasks but the social dynamics and trust factors that drive exchange behavior.",
  },
  {
    id: "web-interface-modeling",
    title: "Visual Modeling of Web Interfaces",
    tagline:
      "Model-driven engineering for designing and generating web UIs",
    tags: ["Metamodeling", "MDE", "Systems"],
    problem:
      "Building web interfaces is repetitive and error-prone, especially when translating design requirements into implementation.",
    approach:
      "Developed models for designing and generating web interfaces using model-driven engineering, exploring abstraction techniques and visual representations.",
    implementation:
      "Metamodeling framework that enables visual system design with automated code generation capabilities for web interfaces.",
    keyInsight:
      "The right level of abstraction in visual models can dramatically simplify system development while preserving the flexibility designers need.",
  },
  {
    id: "blockchain-credentials",
    title: "Blockchain Degree Certification",
    tagline:
      "Secure, verifiable academic credential management on blockchain",
    tags: ["Blockchain", "Systems", "Security"],
    problem:
      "Academic credentials are vulnerable to fraud and verification is slow, requiring manual processes and trusted third parties.",
    approach:
      "Designed a decentralized system leveraging blockchain for transparent, tamper-proof, and instantly verifiable academic credential management.",
    implementation:
      "System architecture combining smart contracts for credential issuance with a verification interface, analyzed for real-world applicability.",
    keyInsight:
      "Decentralization in credential systems is most valuable not for removing trust, but for distributing it — making verification instant and universally accessible.",
  },
  {
    id: "warehouse-monitoring",
    title: "Warehouse Safety Monitoring System",
    tagline:
      "Data-driven operational safety and efficiency monitoring",
    tags: ["Systems", "SE", "Data"],
    problem:
      "Warehouse operations lack real-time visibility into safety risks and efficiency bottlenecks, relying on reactive rather than proactive measures.",
    approach:
      "Designed a monitoring system using structured software engineering practices, focusing on data-driven insights and system reliability.",
    implementation:
      "Collaborative team project applying agile methodologies, with sensor data integration, real-time dashboards, and automated alerting.",
    keyInsight:
      "Effective safety monitoring systems succeed when they provide actionable insights, not just data — operators need to know what to do, not just what happened.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    accent: "cyan",
    skills: [
      { name: "Java / Spring", level: 90 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "Python", level: 82 },
      { name: "SQL (MySQL, Oracle, SQL Server)", level: 85 },
      { name: "HTML / CSS", level: 90 },
      { name: "XML / XSLT / JSON", level: 78 },
    ],
  },
  {
    category: "AI & Research",
    accent: "purple",
    skills: [
      { name: "Large Language Models (LLMs)", level: 85 },
      { name: "Explainable AI (XAI)", level: 78 },
      { name: "Natural Language Interfaces", level: 80 },
      { name: "Model-Driven Engineering", level: 82 },
      { name: "Metamodeling", level: 80 },
    ],
  },
  {
    category: "Design & HCI",
    accent: "teal",
    skills: [
      { name: "User-Centered Design", level: 88 },
      { name: "Participatory Design", level: 82 },
      { name: "Information Visualization", level: 78 },
      { name: "Interaction Design", level: 80 },
      { name: "Usability & Accessibility", level: 82 },
    ],
  },
  {
    category: "Tools & Platforms",
    accent: "cyan",
    skills: [
      { name: "Git / Agile Development", level: 85 },
      { name: "Node.js / NPM", level: 82 },
      { name: "React / Next.js", level: 80 },
      { name: "Docker / Microservices", level: 72 },
      { name: "REST / Postman", level: 80 },
      { name: "SharePoint / O365 / Azure", level: 80 },
      { name: "Windows PowerShell", level: 72 },
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: "2014",
    title: "B.Tech in Information Technology",
    description:
      "Began studies at the Federal University of Technology Owerri (FUTO), Nigeria. Graduated in 2019 with a 3.85/5 GPA, with thesis on 'Development of a Call Center Solution for MSMEs'.",
  },
  {
    year: "2019",
    title: "Start Innovation Hub (Facebook Pre-Incubation)",
    description:
      "Participated in startup incubation in Uyo, Nigeria. Led product ideation, MVP development, market validation, and investor pitching.",
  },
  {
    year: "2019",
    title: "Web Developer at Hubney",
    description:
      "Supported front-end and back-end development of web applications. Worked with Java and databases to manage application data storage and retrieval.",
  },
  {
    year: "2020",
    title: "Junior Software Developer",
    description:
      "Joined Egobeke Cooperative in Owerri, Nigeria. Contributed to design, development, and testing of data-driven software applications.",
  },
  {
    year: "2022",
    title: "Technical Consultant at Planon, Switzerland",
    description:
      "Moved to Zurich. Developed Java-based software extensions, system integrations, and data migrations for enterprise clients.",
  },
  {
    year: "2023",
    title: "Master's in Computer Science, University of Bern",
    description:
      "Completed an M.Sc. in Computer Science focused on Human-Computer Interaction, AI, and metamodeling. Thesis on enabling LLM-based interaction with a metamodeling platform via MCP.",
  },
  {
    year: "2026",
    title: "SpaceXAI Ambassador",
    description:
      "Supporting the growth of the Cursor community in Bern through knowledge-sharing sessions and technical discussions. Guiding students and professionals in AI-assisted development.",
  },
  {
    year: "Now",
    title: "Human-AI Systems Research",
    description:
      "Building tools at the intersection of HCI, LLMs, and model-driven engineering. Passionate about developing and communicating technology solutions while contributing to research, innovation, and community-driven learning. Based in Zurich, Switzerland.",
  },
];

export const leadership: WorkEntry[] = [
  {
    period: "01/2026 – Present",
    title: "SpaceXAI Ambassador",
    company: "SpaceXAI",
    location: "Bern, Switzerland",
    points: [
      "Support the growth of the Cursor community in Bern through knowledge-sharing sessions and technical discussions",
      "Guide students, developers, and professionals in effective use of AI-assisted development tools",
      "Promote responsible adoption of emerging technologies through demonstrations, mentoring, and peer support",
    ],
  },
];

export const workExperience: WorkEntry[] = [
  {
    period: "09/2023 – Present",
    title: "Systems Engineer & User-Focused Software Developer",
    company: "Krentzel Reinigungsdienste",
    location: "Zurich, Switzerland",
    points: [
      "Maintain and enhance company website, ensuring reliable access to business information and services",
      "Provide daily IT support for office systems and users, resolving hardware, software, and connectivity issues",
      "Support digital tools and internal systems used for business operations and customer communication",
      "Assist with basic data handling, reporting, and system reliability improvements",
    ],
  },
  {
    period: "07/2022 – 06/2023",
    title: "Technical Development Consultant",
    company: "Planon",
    location: "Zurich, Switzerland",
    points: [
      "Developed and customized Java-based software extensions to meet client-specific requirements",
      "Configured and supported enterprise business applications for operational and financial data management",
      "Worked on system integrations and data migrations, ensuring consistent data flow between applications",
      "Collaborated with technical and non-technical stakeholders to design systems emphasizing usability",
      "Produced and maintained clear technical documentation supporting long-term system use",
    ],
  },
  {
    period: "09/2020 – 01/2022",
    title: "Junior Software Developer",
    company: "Egobeke Cooperative",
    location: "Owerri, Nigeria",
    points: [
      "Contributed to the design, development, and testing of software applications",
      "Assisted with feature development and bug fixing in data-driven systems",
      "Participated in quality assurance processes to ensure application stability and correctness",
      "Followed best practices in coding standards and collaborative development",
    ],
  },
  {
    period: "12/2019 – 05/2022",
    title: "Technical Support Engineer (Freelancer)",
    company: "Upwork",
    location: "Remote (United States)",
    points: [
      "Supported enterprise clients with SharePoint, Office 365, Exchange Online, and cloud-based solutions",
      "Assisted with system migrations, data configuration, and platform administration",
      "Monitored and troubleshot collaboration and communication systems using diagnostic tools and logs",
    ],
  },
  {
    period: "07/2019 – 12/2019",
    title: "Web Developer",
    company: "Hubney",
    location: "Owerri, Nigeria",
    points: [
      "Supported front-end and back-end development of web applications",
      "Worked with Java and databases to manage application data storage and retrieval",
      "Assisted in testing, debugging, and documenting application functionality",
    ],
  },
  {
    period: "01/2019 – 04/2019",
    title: "Software Developer",
    company: "Start Innovation Hub (Facebook Pre-Incubation)",
    location: "Uyo, Nigeria",
    points: [
      "Engaged in brainstorming sessions and workshops to generate innovative ideas for startup ventures",
      "Collaborated with a team to design and build a minimum viable product (MVP)",
      "Conducted market validation and user testing to gather feedback and validate assumptions",
      "Prepared and delivered pitches to showcase the startup idea to potential investors and stakeholders",
    ],
  },
];

export const researchNodes: ResearchNode[] = [
  {
    id: "hai",
    label: "Human-AI\nInteraction",
    description:
      "Designing interfaces and workflows where humans and AI systems collaborate effectively on complex tasks.",
    group: 1,
  },
  {
    id: "viz",
    label: "Information\nVisualization",
    description:
      "Creating visual representations for trade-off exploration and making complex data understandable.",
    group: 2,
  },
  {
    id: "llm",
    label: "LLMs & Natural\nLanguage",
    description:
      "Building natural language interfaces powered by large language models for non-expert users.",
    group: 3,
  },
  {
    id: "pd",
    label: "Participatory\nDesign",
    description:
      "Involving stakeholders directly in system design to create more inclusive and user-centered solutions.",
    group: 2,
  },
  {
    id: "meta",
    label: "Metamodeling\n& MDE",
    description:
      "Formalizing system structures through model-driven engineering for analysis, generation, and co-creation.",
    group: 3,
  },
  {
    id: "xai",
    label: "Explainable\nAI",
    description:
      "Making AI decision-making processes transparent and interpretable to support human understanding and trust.",
    group: 1,
  },
  {
    id: "ucd",
    label: "User-Centered\nDesign",
    description:
      "Placing human needs, capabilities, and behavior at the center of the design process.",
    group: 2,
  },
  {
    id: "ii",
    label: "Interactive\nIntelligence",
    description:
      "Building intelligent systems that support collaborative decision-making through interactive exploration.",
    group: 1,
  },
];

export const researchLinks: ResearchLink[] = [
  { source: "hai", target: "viz" },
  { source: "hai", target: "llm" },
  { source: "hai", target: "xai" },
  { source: "hai", target: "pd" },
  { source: "hai", target: "ii" },
  { source: "viz", target: "xai" },
  { source: "viz", target: "pd" },
  { source: "llm", target: "meta" },
  { source: "llm", target: "xai" },
  { source: "llm", target: "ii" },
  { source: "pd", target: "ucd" },
  { source: "meta", target: "ii" },
  { source: "ucd", target: "hai" },
  { source: "xai", target: "ii" },
];

export const statusCard = {
  status: "M.Sc. Graduate",
  focus: "Human-AI Interaction",
  currentWork: "SpaceXAI Ambassador",
  location: "Zurich, Switzerland",
};

export const socialLinks = {
  github: "https://github.com/ProTech001",
  linkedin: "https://www.linkedin.com/in/prosper-chima-b33779173/",
  email: "mailto:chimaprosperukoma@gmail.com",
};
