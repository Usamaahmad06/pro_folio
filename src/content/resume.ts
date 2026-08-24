export type Experience = {
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
  tech?: string[];
};

export const experience: Experience[] = [
  {
    role: "LLM Engineer — Internship",
    company: "Plumake Srl",
    location: "Verona, Italy",
    dates: "03/2026 – 06/2026",
    bullets: [
      "Designed and automated computer-vision quality-control systems for products directly on assembly lines, improving accuracy and reducing error margins.",
      "Built image-processing pipelines for object detection, classification, and segmentation for enterprise automation.",
      "Developed retrieval-augmented generation systems for industrial and commercial use.",
      "Built offline language models running fully on-premise with no cloud dependency, for data security and privacy.",
      "Deployed AI assistants over a shared LAN, grounded in confidential company manuals, for internal technical support.",
    ],
    tech: ["Python", "OpenCV", "CNN / object detection", "Local LLM", "RAG", "PHP", "HTML", "CSS"],
  },
  {
    role: "Application Developer",
    company: "Punjab Patente Driving School",
    location: "Italy, remote",
    dates: "10/2025 – 03/2026",
    bullets: [
      "Developed and maintained an interactive quiz platform for the Italian driving-license exam (categories B, C, D, CQC, and others).",
      "Built the initial web app and extended it into a cross-platform mobile app with Flutter.",
      "Managed the full lifecycle from design to deployment on Google Play and the Apple App Store.",
    ],
    tech: ["Flutter", "iOS", "Android", "Full-stack web"],
  },
  {
    role: "Machine Learning Engineer — Internship",
    company: "Decima Ratio",
    location: "Modena, Italy",
    dates: "06/2025 – 09/2025",
    bullets: [
      "Computer vision and quality control: CNN and YOLO models for automated inspection.",
      "Yield optimization: image-based models to estimate weight and dimensions, reducing waste.",
      "Monitoring and anomalies: supported real-time monitoring and anomaly / OEE detection.",
      "Live sports video analysis: improved CV models for horse-racing streams (bet numbers, jockeys).",
      "LLM integration: helped enrich computer-vision analysis with contextual insights.",
    ],
    tech: ["CNN", "YOLO", "Computer Vision", "LLMs"],
  },
  {
    role: "Junior Data Analyst",
    company: "District Health Authority",
    location: "Pakpattan, Pakistan",
    dates: "11/2016 – 12/2023",
    bullets: [
      "Audit team member and procurement assistant; managed store inventory and departmental performance reports.",
      "Administered web portals including BMIS, HIMS, PMIS, EMIS, DHIS, DSS, and MLC.",
      "Supported the district COVID-19 control room and PDMA flood-monitoring statistics (USAID-backed).",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "NexQuick Solutions",
    location: "Lahore, Pakistan",
    dates: "03/2022 – 11/2023",
    bullets: [
      "Developed and maintained web applications and optimized databases.",
      "Collaborated with designers, project managers, and developers to ship projects.",
    ],
  },
];

export const education = [
  {
    title: "MSc in Artificial Intelligence",
    school: "University of Verona, Italy",
    dates: "10/2023 – expected September 2026",
  },
  {
    title: "BSc in Software Engineering",
    school: "COMSATS University of Information Technology, Lahore",
    dates: "04/2016 – 04/2020",
  },
] as const;

export const certifications = [
  {
    title: "AI Engineer for Developers Associate",
    issuer: "DataCamp",
    detail: "Issued Jul 2026 – Expires Jul 2028 · ID AIEDA0012792558722",
  },
  {
    title: "Retrieval Augmented Generation (RAG) with LangChain",
    issuer: "DataCamp",
  },
  {
    title: "Generative AI: Beyond the Chatbot (Google Cloud)",
    issuer: "DataCamp",
    detail: "ID 49,095,921",
  },
  {
    title: "Google: Human-Centered AI",
    issuer: "DataCamp",
  },
  {
    title: "Next.js App Router Fundamentals",
    issuer: "Vercel",
    detail: "Issued Jun 2026",
  },
  {
    title: "Learning Docker",
    issuer: "LinkedIn Learning",
  },
] as const;

export const awards = [
  {
    title: "Innovative Scheme for Youth — Higher Secondary School (2015)",
    detail: "Laptop award for academic excellence.",
  },
  {
    title: "CM Laptop Scheme for Graduates — Higher Education Commission",
    detail: "Laptop award for strong CGPA.",
  },
] as const;
