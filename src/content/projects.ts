export type ProjectSource = "github" | "product" | "research" | "industry";

export type Project = {
  slug: string;
  title: string;
  year: string;
  source: ProjectSource;
  sourceLabel: string;
  featured: boolean;
  image: string;
  gallery?: string[];
  live?: string;
  repo?: string;
  appStore?: string;
  playStore?: string;
  stack: string[];
  summary: string;
  problem: string;
  outcome: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "quiz-patente-bilingue",
    title: "QuizPatente Bilingue",
    year: "2025–2026",
    source: "product",
    sourceLabel: "Product",
    featured: true,
    image: "/projects/quiz-patente/screen-1.jpg",
    gallery: [
      "/projects/quiz-patente/screen-1.jpg",
      "/projects/quiz-patente/screen-2.jpg",
      "/projects/quiz-patente/screen-3.jpg",
    ],
    live: "https://www.punjabpatente.com",
    appStore: "https://apps.apple.com/us/app/quiz-patente-bilingue-2026/id6761006710",
    playStore: "https://play.google.com/store/apps/details?id=com.quizpatentebilingue.iquiz&hl=it",
    stack: ["Flutter", "iOS", "Android", "Full-stack web", "Admin panel"],
    summary:
      "Web and mobile quiz platform for the Italian driving-license exam, built for Punjab Patente Driving School and shipped to the Play Store and App Store.",
    problem:
      "Candidates who are not native Italian speakers still have to pass the same theory exam. The school needed a bilingual, exam-faithful trainer covering categories B, C, D, CQC, and others.",
    outcome:
      "Shipped the first web app, then a Flutter client for iOS and Android, with mock exams, an admin panel, gamification, and a scalable backend. Live at punjabpatente.com.",
    highlights: [
      "Interactive quizzes for Italian license categories B, C, D, CQC, and others",
      "Web app plus cross-platform Flutter mobile clients",
      "Deployed to Google Play and the Apple App Store",
      "Mock exams, admin tools, and gamification",
    ],
  },
  {
    slug: "local-chatgpt",
    title: "Local ChatGPT for industrial use",
    year: "2026",
    source: "industry",
    sourceLabel: "Industry",
    featured: true,
    image: "/projects/local-chatgpt.png",
    stack: ["Ollama", "RAG", "RAGAS", "Neo4j", "Python"],
    summary:
      "Offline conversational AI for industry, running on Ollama models with vector RAG, Graph RAG, and evaluation — already in production use.",
    problem:
      "Factories cannot send confidential manuals to a public LLM. Support staff still need an assistant that answers from those manuals, on the local network.",
    outcome:
      "Designed and deployed an on-premise assistant with vector RAG, advanced chunking, RAGAS evaluation, and Graph RAG on Neo4j. Used internally over LAN with no cloud dependency.",
    highlights: [
      "Ollama-based models, fully offline",
      "Vector RAG plus Graph RAG with Neo4j",
      "RAGAS-based evaluation of retrieval quality",
      "Grounded in confidential company manuals",
    ],
  },
  {
    slug: "lung-xai-vision",
    title: "Lung XAI Vision",
    year: "2025",
    source: "research",
    sourceLabel: "Research",
    featured: true,
    image: "/projects/lung-xai-vision.png",
    repo: "https://github.com/Usamaahmad06/Lung_XAI_Vision",
    stack: ["CNN", "SCATNet", "Explainable AI", "Python"],
    summary:
      "Explainable visual-intelligence model using CNN and SCATNet for binary lung-cancer classification.",
    problem:
      "A cancer-detection model that only outputs a label is hard to trust in a clinical setting. The work needed both accuracy and an explanation of what the network used.",
    outcome:
      "Built a CNN + SCATNet pipeline for binary lung-cancer classification, with explainable-AI tooling around the prediction.",
    highlights: [
      "CNN and scattering-network (SCATNet) features",
      "Binary lung-cancer classification",
      "Public research code on GitHub",
    ],
  },
  {
    slug: "avalanche-continual-learning",
    title: "Avalanche — continual learning",
    year: "2025",
    source: "research",
    sourceLabel: "Research",
    featured: true,
    image: "/projects/avalanche-continual-learning.png",
    repo: "https://github.com/Usamaahmad06/Avalanche-an-end-to-end-library-for-continual-learning",
    stack: ["PyTorch", "Continual learning", "Python"],
    summary:
      "Research and development work on Avalanche, a PyTorch library for continual learning.",
    problem:
      "Standard deep-learning pipelines forget previous tasks. Continual-learning research needs a shared, end-to-end library rather than one-off scripts.",
    outcome:
      "Contributed to Avalanche-style continual-learning work in PyTorch, with public notes and experiments on GitHub.",
    highlights: [
      "PyTorch continual-learning stack",
      "Public repository: Avalanche-an-end-to-end-library-for-continual-learning",
    ],
  },
  {
    slug: "poultry-quality-inspection",
    title: "Real-time poultry quality inspection",
    year: "2025",
    source: "industry",
    sourceLabel: "Industry",
    featured: false,
    image: "/projects/poultry-quality-inspection.png",
    stack: ["YOLO", "Computer Vision", "Industrial automation"],
    summary:
      "YOLO-based computer-vision system for real-time poultry quality inspection with pneumatic sorting.",
    problem:
      "Manual inspection on a line is slow and inconsistent. Defects need to be seen and diverted in real time.",
    outcome:
      "A YOLO inspection pipeline tied to pneumatic sorting for automated quality control.",
    highlights: [
      "YOLO detection on a production-style line",
      "Pneumatic sorting of inspected items",
    ],
  },
  {
    slug: "snake-io",
    title: "Snake IO",
    year: "2025",
    source: "github",
    sourceLabel: "GitHub",
    featured: false,
    image: "/projects/snake-io.png",
    repo: "https://github.com/Usamaahmad06/Snake_io",
    stack: ["React Native", "TypeScript"],
    summary: "Cross-platform mobile game built with React Native and TypeScript.",
    problem: "A small, complete mobile game is a useful test of input, animation, and store-ready packaging.",
    outcome: "Shipped a Snake IO client in React Native / TypeScript, with the repo on GitHub.",
    highlights: ["React Native and TypeScript", "Cross-platform mobile game"],
  },
  {
    slug: "hierarchical-summarization",
    title: "Hierarchical summarization system",
    year: "2024",
    source: "research",
    sourceLabel: "Research",
    featured: false,
    image: "/projects/hierarchical-summarization.png",
    repo: "https://github.com/Usamaahmad06/Hierarchical-System-for-Summarization",
    stack: ["BERT", "Transformers", "NLP", "Python"],
    summary: "BERT and Transformers pipeline for hierarchical summarization of medical text.",
    problem: "Long medical articles are hard to skim. A flat summarizer loses section structure.",
    outcome: "A hierarchical summarization system for medical text, published as course/research code.",
    highlights: ["BERT and Transformers", "Medical-text summarization"],
  },
  {
    slug: "handwriting-cnn",
    title: "Handwriting recognition with CNN",
    year: "2024",
    source: "research",
    sourceLabel: "Research",
    featured: false,
    image: "/projects/handwriting-cnn.png",
    repo: "https://github.com/Usamaahmad06/Handwriting_Recognition_using_CNN",
    stack: ["CNN", "MNIST", "Python"],
    summary: "CNN digit classifier trained on MNIST for handwritten-digit recognition.",
    problem: "Classic vision baseline: turn handwritten digits into labels with a convolutional network.",
    outcome: "A CNN handwriting recognizer with public training notebooks.",
    highlights: ["MNIST digit classifier", "Convolutional neural network"],
  },
  {
    slug: "imdb-sentiment",
    title: "IMDB sentiment analysis",
    year: "2024",
    source: "research",
    sourceLabel: "Research",
    featured: false,
    image: "/projects/imdb-sentiment.png",
    repo: "https://github.com/Usamaahmad06/IMDB_Pr_ML",
    stack: ["SVM", "Naive Bayes", "TF-IDF", "Python"],
    summary: "Classic NLP sentiment pipeline on IMDB reviews using SVM, Naive Bayes, and TF-IDF.",
    problem: "Review text needs a reliable positive/negative label without a large neural model.",
    outcome: "A TF-IDF plus classical-ML sentiment stack, with code on GitHub.",
    highlights: ["SVM and Naive Bayes", "TF-IDF features on IMDB"],
  },
  {
    slug: "xai-labs",
    title: "XAI Labs",
    year: "2025",
    source: "github",
    sourceLabel: "GitHub",
    featured: false,
    image: "/projects/xai-labs.png",
    repo: "https://github.com/Usamaahmad06/XAI_Labs",
    stack: ["Explainable AI", "Python"],
    summary: "Lab work and experiments around explainable AI methods.",
    problem: "XAI techniques need a place to be tried, compared, and documented outside a single paper repo.",
    outcome: "A public XAI labs repository for explainability experiments.",
    highlights: ["Explainable-AI experiments", "Public GitHub repo"],
  },
  {
    slug: "nlp-medical-articles",
    title: "NLP on medical and non-medical articles",
    year: "2024",
    source: "github",
    sourceLabel: "GitHub",
    featured: false,
    image: "/projects/nlp-medical-articles.png",
    repo: "https://github.com/Usamaahmad06/NLP_MEDICAL_AND_NON-MEDICAL_ARTICLES",
    stack: ["NLP", "Python"],
    summary: "NLP experiments classifying and analyzing medical versus non-medical articles.",
    problem: "Domain detection is a prerequisite for medical NLP pipelines that should not mix corpora blindly.",
    outcome: "A dedicated repo for medical / non-medical article NLP work.",
    highlights: ["Medical vs non-medical text", "Public GitHub repo"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}
