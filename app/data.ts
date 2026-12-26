export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const site =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://letmebesai.github.io/Personal-Portfolio";
export const name = "Sai Srinivas Chintapenta",
  github = "https://github.com/letmebesai",
  linkedin = "https://www.linkedin.com/in/sai-srinivas-chintapenta-2b74aa1b3/",
  email = "srinivassai438@gmail.com";
export const nav = [
  "Projects",
  "About",
  "Experience",
  "Skills",
  "Research",
  "Contact",
];
export const skills = {
  Languages: "Python, SQL, C++ (STL), Java basics",
  "Data engineering": "Airflow, ETL, data modeling, warehouse validation",
  Analytics: "Pandas, NumPy, Excel, Seaborn",
  "AI & ML": "PyTorch, scikit-learn, Flower, LangChain, FAISS",
  Backend: "FastAPI, Streamlit, MCP",
  Databases: "PostgreSQL, pgvector, MySQL",
  Cloud: "Neon, AWS fundamentals",
  DevOps: "Git, GitHub Actions, Docker Compose",
};
export interface Project {
  slug: string;
  title: string;
  category: string;
  tags: string;
  repo?: string;
  problem: string;
  pipeline: string[];
  result: string;
  next: string;
}
export const projects: Project[] = [
  {
    slug: "filinglens",
    title: "FilingLens",
    category: "AI",
    tags: "Python, MCP, SEC EDGAR",
    repo: "filinglens",
    problem:
      "How can an AI assistant show exactly where it found a financial claim?",
    pipeline: [
      "Fetch SEC filings within request limits",
      "Store the raw source alongside filing metadata",
      "Design MCP responses with section and date citations",
    ],
    result:
      "In development. The repository includes an SEC client, ingestion code and a smoke test. Hybrid search and the evaluation suite are planned.",
    next: "Check citation accuracy against a fixed set of filing questions.",
  },
  {
    slug: "finance",
    title: "Personal Finance Advisor",
    category: "Data",
    tags: "PostgreSQL, Python, RAG",
    repo: "personal-finance-tracker-advisor",
    problem:
      "Bank descriptions vary even for the same merchant. A useful spending report needs consistent categories and verifiable totals.",
    pipeline: [
      "Read statement rows from CSV",
      "Apply merchant rules before embedding similarity",
      "Build budget and cash flow views in PostgreSQL",
      "Pass computed facts to the advisor",
    ],
    result:
      "The CLI produces JSON summaries. Repeated corrections become candidate rules for review.",
    next: "Measure category errors on unfamiliar merchants.",
  },
  {
    slug: "tactics",
    title: "Football Tactical Analytics",
    category: "AI",
    tags: "FastAPI, pgvector, Airflow",
    repo: "football-multimodal-rag-analytics",
    problem:
      "How can analysts find the right moment in a match using a tactical question?",
    pipeline: [
      "Ingest StatsBomb events and freeze frames",
      "Map coordinates to a 105 by 68 metre pitch",
      "Index event embeddings in Neon PostgreSQL",
      "Query through FastAPI and Streamlit",
    ],
    result:
      "The project connects spatial event processing with semantic retrieval and a pitch interface. Matching broadcast video to events remains a synchronization challenge.",
    next: "Evaluate retrieval against analyst-selected sequences.",
  },
  {
    slug: "warehouse",
    title: "European Soccer Warehouse",
    category: "Data",
    tags: "MySQL, SQL, Python",
    repo: "soccer-data-engineering",
    problem:
      "Match results and player attributes have different levels of detail. Joining them directly risks double counting.",
    pipeline: [
      "Audit source tables",
      "Load and validate staging tables",
      "Reconcile match facts with the source",
      "Publish attribute marts and market views",
    ],
    result:
      "A sequence of 15 SQL scripts covers exploration through analytics validation.",
    next: "Add incremental loads for new seasons.",
  },
  {
    slug: "crop",
    title: "Federated Crop Diagnosis",
    category: "Research",
    tags: "Flower, FedProx, PyTorch",
    repo: "Decentralized-crop-disease-diagnosis-fedratedlearning-xai",
    problem:
      "Can farms train a shared disease classifier while keeping leaf images local?",
    pipeline: [
      "Split 13,613 leaf images across three crop-specific clients",
      "Train locally with FedProx and coordinate updates with Flower",
      "Classify 17 classes with VGG16 and a Vision Transformer",
      "Explain predictions with Grad-CAM and a small language model",
    ],
    result:
      "I implemented client-server training and benchmarked four CNNs. Our team reported 98% overall test accuracy on this dataset despite different crop distributions.",
    next: "Evaluate on edge devices and additional crops.",
  },
  {
    slug: "orders",
    title: "Task Complexity Classifier",
    category: "AI",
    tags: "Python, TF-IDF, Streamlit",
    repo: "ML-Model-for-Predicting-Complexity-Weights-from-Text-Descriptions",
    problem:
      "Work orders arrive as free text, making manual triage inconsistent.",
    pipeline: [
      "Clean service descriptions",
      "Vectorize terms with TF-IDF",
      "Predict complexity with a random forest",
    ],
    result:
      "At Enova I deployed an interactive Streamlit workflow for real-time predictions and refined it with mentors.",
    next: "Track misclassifications across service types.",
  },
  {
    slug: "chatbot",
    title: "Enterprise Knowledge Retrieval Chatbot",
    category: "AI",
    tags: "Python, LangChain, FAISS",
    problem: "Employees need answers grounded in corporate PDFs and documents.",
    pipeline: [
      "Prepare document text in Python",
      "Index embeddings with FAISS",
      "Retrieve relevant passages with LangChain to ground answers",
    ],
    result:
      "Optimizing embeddings reduced retrieval latency to 200 ms and improved answer accuracy by 40% in project testing.",
    next: "Test abstention when sources lack the answer.",
  },
  {
    slug: "churn",
    title: "Customer Churn Prediction",
    category: "Data",
    tags: "SMOTE, Streamlit, Seaborn",
    problem: "Class imbalance can hide customers at risk of leaving.",
    pipeline: [
      "Resample with SMOTE",
      "Train a random forest",
      "Visualize churn drivers in Streamlit",
    ],
    result: "The model reached 85% recall in project evaluation.",
    next: "Compare precision at different outreach thresholds.",
  },
];
export function filterProjects(category: string, q: string) {
  return projects.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      [p.title, p.tags, p.problem]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
}
