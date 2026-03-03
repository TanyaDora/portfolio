export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  tags: string[];
};

export type ProjectItem = {
  title: string;
  when?: string;
  description: string;
  bullets: string[];
  tags: string[];
};

export const profile = {
  name: "Tanya Dora",
  title: "AI Engineer / Software Engineer",
  location: "Freiburg im Breisgau, Germany",
  email: "dora.tanya1210@gmail.com",
  phone: "+49 1782987220",
  github: "https://github.com/TanyaDora",
  linkedin: "https://www.linkedin.com/in/tanya-dora12",
  headline: "A Software Engineer with a specialization in Artificial Intelligence.",
};

export const experiences: ExperienceItem[] = [
  {
    company: "Andreas STIHL AG & Co. KG",
    role: "Software Engineer — Thesis",
    location: "Waiblingen, Germany",
    start: "Oct 2025",
    end: "Present",
    bullets: [
      "Designed and deployed a modular multi-agent LLM architecture using Azure AI Foundry and LangGraph for enterprise IT workflows.",
      "Built LLM-based classification and automated feedback with structured benchmarking (Accuracy, F1, MCC).",
      "Integrated ServiceNow and Azure DevOps APIs for ticket classification, completeness scoring, and workflow automation.",
      "Implemented backend services, REST APIs, and CI/CD pipelines for secure Azure deployment and monitoring.",
    ],
    tags: ["LLMs", "LangGraph", "Azure", "FastAPI", "ServiceNow", "CI/CD"],
  },
  {
    company: "Andreas STIHL AG & Co. KG",
    role: "Software Engineer",
    location: "Waiblingen, Germany",
    start: "Apr 2023",
    end: "Mar 2025",
    bullets: [
      "Developed enterprise mobile and backend tools to automate supplier audit workflows.",
      "Built backend integrations and data processing logic using Python to support audit validation and reporting.",
      "Improved software quality via audits and compliance with enterprise engineering standards.",
    ],
    tags: ["Python", "Backend", "Enterprise", "Flutter"],
  },
  {
    company: "Samsung Electronics",
    role: "Software Engineer",
    location: "Noida, India",
    start: "Jan 2021",
    end: "Feb 2023",
    bullets: [
      "Designed and deployed Python automation tooling reducing Android testing time by 70%.",
      "Owned full SDLC for automation tools used across engineering teams.",
      "Debugged and resolved system-level issues improving OS stability and reliability.",
    ],
    tags: ["Python", "C/C++", "Android", "Linux", "Automation"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Time-Series Forecasting using Mamba State-Space Models",
    description:
      "Deep learning forecasting model focusing on long temporal dependencies with reproducible evaluation.",
    bullets: [
      "Implemented a Mamba-based model in PyTorch for multivariate forecasting.",
      "Added prior knowledge + attention mechanisms for improved stability.",
      "Automated training + hyperparameter tuning using Optuna.",
    ],
    tags: ["PyTorch", "Time-Series", "Mamba", "Optuna"],
  },
  {
    title: "Reinforcement Learning using Kolmogorov-Arnold Networks",
    description:
      "Hybrid KAN-LSTM architecture and benchmarking across RL algorithms.",
    bullets: [
      "Built KAN-LSTM in PyTorch for Gymnasium control tasks.",
      "Improved generalization vs standard LSTM in ADRQN settings.",
      "Benchmarked DQN, ADRQN, and PPO pipelines.",
    ],
    tags: ["Reinforcement Learning", "PyTorch", "KAN", "PPO", "DQN"],
  },
  {
    title: "AutoML Pipeline for Image Classification",
    when: "Jul 2024 – Aug 2024",
    description: "Reusable AutoML training pipeline with model selection and tuning.",
    bullets: [
      "Automated preprocessing, augmentation, training, and evaluation.",
      "Bayesian optimization + DARTS for architecture selection.",
      "Improved accuracy up to 0.87 across datasets.",
    ],
    tags: ["AutoML", "Computer Vision", "DARTS", "Bayesian Optimization"],
  },
  {
    title: "Insurance Cost Prediction (Microsoft KSI)",
    when: "Jul 2020",
    description: "Classical ML pipeline comparing baseline and ensemble approaches.",
    bullets: [
      "Built models with scikit-learn (RF, Linear Regression, PCA).",
      "Best performance: R² 0.88 with Random Forest.",
    ],
    tags: ["scikit-learn", "Pandas", "ML"],
  },
];

export const skills = {
  programming: ["Python", "C", "C++", "SQL", "Dart"],
  ai: [
    "PyTorch",
    "Scikit-learn",
    "Deep Learning",
    "Generative AI",
    "LLMs",
    "Transformers",
    "Reinforcement Learning",
    "Computer Vision",
    "Time-Series",
  ],
  llm: ["LangGraph", "Prompt Engineering", "Multi-Agent Systems", "RAG"],
  cloud: ["Microsoft Azure", "CI/CD", "Docker", "FastAPI", "REST APIs", "ServiceNow"],
};