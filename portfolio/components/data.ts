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
  github?: string;
};

export const profile = {
  name: "Tanya Dora",
  title: "AI Engineer / Software Engineer",
  location: "Freiburg im Breisgau, Germany",
  email: "dora.tanya1210@gmail.com",
  github: "https://github.com/TanyaDora",
  linkedin: "https://www.linkedin.com/in/tanya-dora12",
  headline: "A Software Engineer with a specialization in Artificial Intelligence.",
};

export const experiences: ExperienceItem[] = [
  {
    company: "Andreas STIHL AG & Co. KG",
    role: "Master Thesis Student - AI Engineer",
    location: "Waiblingen, Germany",
    start: "Oct 2025",
    end: "Present",
    bullets: [
      "Designed and deployed a modular multi-agent LLM architecture using Azure AI and LangGraph for enterprise IT workflows.",
      "Built an end-to-end AI pipeline integrating ServiceNow and Azure DevOps for automated ticket classification and workflow automation.",
      "Developed scalable backend services and CI/CD pipelines for production deployment in Azure.",
    ],
    tags: ["Python","LLMs", "LangGraph", "Azure", "FastAPI", "ServiceNow", "CI/CD", "Pytorch", "Rest APIs", "Azure DevOps", "Prompt Engineering"],
  },
  {
    company: "Andreas STIHL AG & Co. KG",
    role: "Working Student - Software Engineer",
    location: "Waiblingen, Germany",
    start: "Apr 2023",
    end: "Mar 2025",
    bullets: [
      "Developed  a prototype for enterprise mobile and backend tools to automate supplier audit workflows.",
      "Built backend integrations and processing pipelines for automated validation and reporting.",
      "Improved software quality via audits and compliance with enterprise engineering standards.",
    ],
    tags: ["Python","Flutter", "Mobile Application Development", "Software Quality", "Dart" , "Firebase", "Backend Development" , "Enterprise Software", "Git", "CI/CD"],
  },
  {
    company: "Samsung Electronics",
    role: "Software Engineer",
    location: "Noida, India",
    start: "Jan 2021",
    end: "Feb 2023",
    bullets: [
      "Designed and deployed Python automation tooling reducing Android testing time by 70%.",
      "Owned the full lifecycle of internal automation tools from design to deployment.",
      "Debugged system-level software issues improving stability across production environments.",
      "Conducted technical research, idea generation, and documentation in an R&D environment",
    ],
    tags: ["Python", "C/C++", "Android", "Linux", "Automation", "SQL", "ADB Shell Scripting", "System Debugging", "Data Engineering"],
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
    tags: ["Python","PyTorch", "Time-Series", "Mamba", "Optuna", "Transformers", "Deep Learning", "Attention Mechanisms", "Embeddings"],
    github: "https://github.com/TanyaDora/Mamba_PriorKnowledge-timeseries",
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
    tags: ["Reinforcement Learning", "KAN", "MLP", "PPO", "DQN", "ADRQN", "Gymnasium", "LSTM"],
    github: "https://github.com/TanyaDora/KAN_Based_LSTM",
  },
  {
    title: "AutoML Pipeline for Image Classification",
    description: "Reusable AutoML training pipeline with model selection and tuning.",
    bullets: [
      "Automated preprocessing, augmentation, training, and evaluation.",
      "Bayesian optimization + DARTS for architecture selection.",
      "Improved accuracy up to 0.87 across datasets.",
    ],
    tags: ["AutoML", "Computer Vision", "DARTS", "Bayesian Optimization","PyTorch", "Image Classification", "Data Augmentation"],
    github: "https://github.com/TanyaDora/AutoML-for-Vision-Datasets",
  },
  {
    title: "Microsoft (KSI)- Insurance Cost Prediction",
    description: "Classical ML pipeline comparing baseline and ensemble approaches.",
    bullets: [
      "Built models with scikit-learn (RF, Linear Regression, PCA).",
      "Best performance: R² 0.88 with Random Forest.",
    ],
    tags: ["Python","scikit-learn", "Pandas", "Machine Learning", "Numpy", "Data Preprocessing", "Feature Engineering", "Ensemble Methods"],
  },
  {
  title: "Rockwell Automation - Internship",
  description: "System Development and Integration",
  bullets: [
    "Worked with SCADA systems for real-time industrial monitoring and data visualization.",
    "Configured software components and system interfaces to integrate backend data sources.",
    "Supported deployment, system integration, and testing within an industrial software environment.",
    "Gained exposure to industrial automation workflows and production monitoring systems."
  ],
  tags: ["SCADA", "FactoryTalk View Studio", "System Integration", "Industrial Automation", "Data Visualization", "Software Configuration", "System Testing"],
  },
  {
  title: "Interactive AI Engineer Portfolio Website",
  description:
    "A modern interactive portfolio website showcasing projects, experience, and technical skills with smooth animations and dynamic UI.",
  bullets: [
    "Designed and developed a responsive portfolio using Next.js and React.",
    "Implemented animated UI interactions using Framer Motion.",
    "Created an interactive particle-based background and custom cursor effects.",
    "Built modular project cards with modal views for detailed project exploration."
  ],
  tags: ["Next.js", "React", "TypeScript", "Framer Motion", "Tailwind","vercel", "Web Development", "UI/UX Design", "Interactive Design", "Frontend Development"],
  github: "https://github.com/yourusername/portfolio-website"
},
{
  title: "High Performance Computing with MPI (Parallel Grid Processing)",
  description:
    "Parallel computing project implementing a 2D Cartesian process topology using MPI with performance benchmarking and scaling analysis.",
  bullets: [
    "Implemented distributed computation using MPI with a 2D Cartesian grid topology.",
    "Developed neighbor communication and collective operations across processes.",
    "Analyzed parallel performance and scaling behavior across multiple process counts.",
    "Automated experiment logging and visualized speedup and runtime metrics."
  ],
  tags: ["High Performance Computing", "MPI", "Parallel Computing", "Python", "Distributed Systems", "Performance Analysis", "Scaling Analysis", "Data Visualization"],
  github: "https://github.com/TanyaDora/High_Performance_Computing"
}

];

export const skills = {
  programming: [
    "Python",
    "C",
    "C++",
    "SQL",
    "Dart",
    "JavaScript",
    "TypeScript",
    "Bash",
    "Git",
    "Java",
  ],

  ai: [
    "PyTorch",
    "Scikit-learn",
    "Deep Learning",
    "Generative AI",
    "Large Language Models",
    "Transformers",
    "Reinforcement Learning",
    "Computer Vision",
    "Time-Series Forecasting",
    "AutoML"
  ],

  llm: [
    "LangGraph",
    "LangChain",
    "Prompt Engineering",
    "Retrieval-Augmented Generation (RAG)",
    "Multi-Agent Systems",
    "LLM Application Development",
  ],

  backend: [
    "FastAPI",
    "REST APIs",
    "Microservices",
    "API Integration",
    "System Design",
    "Scalable Architectures",
    "Production Debugging"
  ],

  cloud: [
    "Microsoft Azure",
    "CI/CD Pipelines",
    "Azure DevOps",
    "Docker",
    "Linux",
    "ServiceNow",
    "Cloud Application Deployment"
  ],

  data: [
    "Pandas",
    "NumPy",
    "Optuna",
    "Bayesian Optimization",
    "ML Pipelines",
    "PostgreSQL",
    "JSON",
    "Database Design"
  ],

  web: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Framer Motion",
    "Vercel"
  ],

  mobile: [
    "Flutter",
    "Android",
    "iOS",
    "Firebase"
  ]
};