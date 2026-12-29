/**
 * Portfolio Configuration — Suwin J
 * ---------------------------------
 * Edit this single file to update your bio, links, graduation year,
 * real projects, certifications, and coursework. The site updates
 * automatically when you save and refresh.
 */
window.PORTFOLIO_DATA = {
  identity: {
    name: "Suwin J",
    firstName: "Suwin",
    monogram: "SJ",
    roleEyebrow: "B.E. AI & ML · Muthayammal Engineering College",
    headlineAccent: "Designing practical systems",
    headlineRest: "with machine learning & clean code.",
    lead: "Undergraduate in Artificial Intelligence & Machine Learning at Muthayammal Engineering College, focused on data-driven modeling, neural networks, and turning AI concepts into reliable, readable software.",
    email: "suwinjayaseelan12@gmail.com",
    degree: "Bachelor of Engineering (B.E.)",
    department: "Artificial Intelligence & Machine Learning",
    degreeShort: "B.E. AI & ML",
    institution: "Muthayammal Engineering College",
    location: "Rasipuram, Namakkal, Tamil Nadu",
    // Optional fields — leave "" to hide until you are ready to add them
    batch: "",         // e.g., "2023 – 2027"
    cgpa: "",          // e.g., "8.6 / 10"
    availability: "",  // e.g., "Open to AI/ML internships"
    portrait: "assets/suwin-portrait.png",
    portraitAlt: "Portrait of Suwin J"
  },

  // Optional external links — any empty string is cleanly hidden on the page
  links: {
    github: "",    // e.g., "https://github.com/your-username"
    linkedin: "",  // e.g., "https://linkedin.com/in/your-handle"
    resume: "",    // e.g., "assets/Suwin_J_Resume.pdf"
    kaggle: ""     // e.g., "https://www.kaggle.com/your-username"
  },

  about: {
    paragraphs: [
      "I am Suwin J, pursuing my B.E. in Artificial Intelligence & Machine Learning at Muthayammal Engineering College in Rasipuram, Tamil Nadu. I care about understanding the math and intuition behind models before scaling them up.",
      "My learning focuses on the full lifecycle of intelligent systems—from exploratory data analysis and baseline modeling to deep learning architectures, rigorous evaluation, and clean interfaces that make results easy to inspect and use.",
      "I value reproducible experiments, honest error analysis, and straightforward engineering over hype. Every project I build aims to answer a clear question with measurable behavior."
    ],
    facts: [
      { label: "Degree", value: "B.E. — AI & Machine Learning" },
      { label: "Institution", value: "Muthayammal Engineering College" },
      { label: "Base", value: "Rasipuram, Tamil Nadu" },
      { label: "Email", value: "suwinjayaseelan12@gmail.com", isEmail: true }
    ]
  },

  focusAreas: [
    {
      id: "ml",
      index: "01",
      title: "Machine Learning & Data",
      summary: "Structured pipelines for cleaning raw datasets, engineering meaningful features, establishing interpretable baselines, and validating generalization.",
      topics: ["EDA & Visualization", "Feature Engineering", "Regression & Classification", "Cross-Validation", "Scikit-Learn"]
    },
    {
      id: "cv",
      index: "02",
      title: "Deep Learning & Vision",
      summary: "Building and fine-tuning neural architectures for image understanding, balancing augmentation strategies with transparent failure inspection.",
      topics: ["Neural Networks", "CNNs", "Transfer Learning", "Image Augmentation", "Error Inspection"]
    },
    {
      id: "nlp",
      index: "03",
      title: "NLP & Applied AI",
      summary: "Working with text representations, semantic embeddings, and retrieval-augmented pipelines that keep model outputs grounded in source context.",
      topics: ["Text Preprocessing", "Embeddings", "Transformers", "Semantic Search", "RAG Workflows"]
    },
    {
      id: "eng",
      index: "04",
      title: "Engineering & Delivery",
      summary: "Packaging experiments as reproducible repositories, lightweight REST APIs, and approachable browser demos that others can actually run.",
      topics: ["Python", "Git & Version Control", "FastAPI / Flask", "Notebooks", "Interactive Demos"]
    }
  ],

  /**
   * Projects
   * --------
   * The entries below are STARTER BLUEPRINTS marked `isTemplate: true`
   * so visitors clearly know they are editable templates.
   * When you replace an entry with your real project:
   *   1. Update title, summary, problem, approach, outcomes, stack, repoUrl, demoUrl.
   *   2. Set `isTemplate: false`.
   * When every project has `isTemplate: false`, the blueprint banner disappears.
   */
  projects: [
    {
      id: "vision-classifier",
      isTemplate: true,
      featured: true,
      category: "Computer Vision",
      filterKey: "cv",
      year: "Blueprint 01",
      title: "Explainable Image Classification Pipeline",
      tagline: "Transfer learning workflow with augmentation, confusion diagnostics, and visual attribution.",
      summary: "A structured starter blueprint for an end-to-end computer vision project—separating data checks, training loops, evaluation metrics, and visual error inspection.",
      problem: "Image classifiers often report strong headline accuracy while silently relying on background shortcuts or struggling with underrepresented classes.",
      approach: [
        "Split datasets cleanly by class and source to prevent leakage across train, validation, and test folds.",
        "Benchmark a compact CNN baseline before fine-tuning a pretrained backbone with controlled augmentations.",
        "Pair per-class precision/recall reports with saliency overlays to diagnose misclassified samples."
      ],
      pipeline: ["Raw Images", "Stratified Split", "Augmentation", "Transfer Backbone", "Grad-CAM Review"],
      metricsToTrack: ["Macro F1 Score", "Confusion Matrix", "Per-Class Recall", "Inference Latency"],
      stack: ["Python", "PyTorch / TensorFlow", "OpenCV", "Matplotlib"],
      repoUrl: "",
      demoUrl: "",
      visual: "vision"
    },
    {
      id: "tabular-engine",
      isTemplate: true,
      featured: false,
      category: "Machine Learning",
      filterKey: "ml",
      year: "Blueprint 02",
      title: "Reproducible Tabular Prediction Engine",
      tagline: "Leakage-free preprocessing, baseline-to-ensemble comparison, and feature attribution.",
      summary: "A template for structured-data modeling that compares linear baselines against tree ensembles inside a single repeatable pipeline.",
      problem: "Ad-hoc notebook experiments easily mix preprocessing across splits and obscure whether complex models genuinely beat simpler baselines.",
      approach: [
        "Encapsulate imputation, scaling, and encoding inside unified scikit-learn pipeline stages.",
        "Compare logistic/ridge baselines, random forests, and gradient boosting under identical k-fold splits.",
        "Document top feature contributions and calibration curves alongside model selection trade-offs."
      ],
      pipeline: ["CSV Ingestion", "EDA & Cleaning", "Pipeline Fit", "K-Fold Compare", "Feature Report"],
      metricsToTrack: ["ROC-AUC / RMSE", "Cross-Val Variance", "Calibration Curve", "Feature Importance"],
      stack: ["Python", "Pandas", "Scikit-Learn", "NumPy"],
      repoUrl: "",
      demoUrl: "",
      visual: "tabular"
    },
    {
      id: "doc-rag",
      isTemplate: true,
      featured: false,
      category: "NLP & Applied AI",
      filterKey: "nlp",
      year: "Blueprint 03",
      title: "Grounded Document Q&A Assistant",
      tagline: "Semantic chunking, dense retrieval, and citation-backed answers for study notes.",
      summary: "A practical blueprint for indexing PDFs or lecture notes locally so answers trace directly back to the retrieved source passages.",
      problem: "Generic language models can answer confidently without grounding, making it hard to verify facts when studying dense technical material.",
      approach: [
        "Parse source documents into overlapping sections while preserving page and heading metadata.",
        "Embed chunks into a vector index and score retrieval quality before connecting generation.",
        "Render clickable source citations beside every answer and abstain when context similarity is low."
      ],
      pipeline: ["PDF / Notes", "Chunk + Metadata", "Vector Index", "Top-K Retrieval", "Cited Answer"],
      metricsToTrack: ["Recall@K", "Source Grounding", "Response Time", "Abstention Rate"],
      stack: ["Python", "Embeddings", "Vector Store", "FastAPI"],
      repoUrl: "",
      demoUrl: "",
      visual: "rag"
    },
    {
      id: "experiment-ui",
      isTemplate: true,
      featured: true,
      category: "Engineering",
      filterKey: "eng",
      year: "Blueprint 04",
      title: "Model Evaluation & Demo Workspace",
      tagline: "Lightweight interface to compare runs, inspect edge cases, and share predictions.",
      summary: "A front-end and API scaffold for turning trained notebooks into clean interactive demos that peers and reviewers can test directly.",
      problem: "Strong modeling work often stays buried inside long notebooks, making it difficult to compare experiments or demonstrate real inputs quickly.",
      approach: [
        "Log parameters, validation scores, and sample error cases into a clean JSON schema per run.",
        "Serve predictions through a validated endpoint with clear input bounds and graceful error states.",
        "Present side-by-side run comparisons and interactive inference previews in a responsive web UI."
      ],
      pipeline: ["Run Artifacts", "Schema Export", "Inference API", "Side-by-Side UI", "Shareable Demo"],
      metricsToTrack: ["Run Reproducibility", "API P95 Latency", "Input Validation", "Demo Clarity"],
      stack: ["Python", "FastAPI", "HTML / CSS / JS", "JSON"],
      repoUrl: "",
      demoUrl: "",
      visual: "workspace"
    }
  ],

  education: {
    institution: "Muthayammal Engineering College",
    degree: "Bachelor of Engineering (B.E.)",
    major: "Artificial Intelligence & Machine Learning",
    location: "Kakkaveri, Rasipuram, Namakkal District, Tamil Nadu",
    summary: "Undergraduate engineering program focused on computational foundations, statistical learning, neural networks, and software engineering principles.",
    coursework: [
      "Probability & Statistics",
      "Linear Algebra",
      "Data Structures & Algorithms",
      "Machine Learning",
      "Deep Learning",
      "Python Programming",
      "Database Management Systems",
      "Operating Systems"
    ]
  },

  /**
   * Optional Milestones — Certifications, Hackathons, Internships, Workshops.
   * Example entry:
   * {
   *   date: "2025",
   *   type: "Certification",
   *   title: "Machine Learning Specialization",
   *   org: "Coursera / DeepLearning.AI",
   *   detail: "Completed supervised learning, neural networks, and recommender labs."
   * }
   */
  milestones: [],

  contact: {
    heading: "Let’s build something thoughtful together.",
    subcopy: "Reach out for AI & ML project collaborations, internships, hackathon teams, or technical conversations.",
    topics: [
      "Internship Opportunity",
      "Project Collaboration",
      "Hackathon Team",
      "General Hello"
    ]
  }
};
