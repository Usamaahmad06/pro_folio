export const profile = {
  name: "Usama Ahmad",
  firstName: "Usama",
  title: "AI / Machine Learning Engineer",
  headline:
    "AI/ML engineer in Verona building computer vision, RAG, and offline LLM systems — plus the products around them.",
  summary:
    "MSc Artificial Intelligence student at the University of Verona (graduating September 2026), with hands-on work in computer vision, NLP, deep learning, and LLM systems. Built a production Local ChatGPT on Ollama that is already in industrial use, and shipped QuizPatente Bilingue as a web and mobile exam-prep product.",
  about: [
    "I work across applied research and production: lung cancer detection with CNN and SCATNet, contributions to the Avalanche continual-learning framework, industrial RAG pipelines, and on-premise LLM assistants that never leave the company network.",
    "I am comfortable across the stack — TensorFlow, PyTorch, and Keras on the model side; Python, Django, Laravel, ASP.NET Core, and Node.js on the backend; AWS, GCP, and Azure in the cloud; Flutter and React Native on mobile.",
  ],
  location: "Verona, Italy",
  phone: "+39 350 989 9960",
  phoneHref: "tel:+393509899960",
  email: "usamaahmad06@gmail.com",
  github: "https://github.com/Usamaahmad06",
  githubHandle: "Usamaahmad06",
  avatar: "https://avatars.githubusercontent.com/u/157068388?v=4",
  cvHref: "/Usama_Ahmad_CV.docx",
  cvLabel: "Download CV (Word)",
  availability: "Open to AI/ML, computer vision, and applied LLM roles.",
  skills: [
    {
      group: "AI / ML",
      items: [
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "LLMs",
        "RAG",
        "Prompt Engineering",
        "Explainable AI",
      ],
    },
    {
      group: "Frameworks",
      items: [
        "TensorFlow",
        "PyTorch",
        "Keras",
        "OpenCV",
        "LangChain",
        "BERT",
        "Transformers",
        "YOLO",
      ],
    },
    {
      group: "Languages",
      items: ["Python", "Java", "C/C++", "C#", "JavaScript/TypeScript", "PHP", "Dart", "SQL"],
    },
    {
      group: "Backend / Web",
      items: ["Django", "Laravel", "ASP.NET Core", "Node.js", "React", "Next.js", "REST APIs"],
    },
    {
      group: "Mobile",
      items: ["Flutter (iOS/Android)", "React Native"],
    },
    {
      group: "Cloud, data & DevOps",
      items: ["AWS", "GCP", "Azure", "MongoDB", "Spark", "Hadoop", "Docker", "Git", "CI/CD", "On-prem LLM deploy"],
    },
  ],
  spokenLanguages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "C1" },
    { name: "Italian", level: "B1" },
  ],
  licenses: ["Category A1", "Category B"],
  interests: ["Running", "Badminton", "Pencil sketching", "Tech blogging", "Hiking & travel"],
} as const;
