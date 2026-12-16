/* ============================================================
   EDIT HERE. Every link and project on the page comes from this
   object. Leave a value as "" and it is hidden.
   ============================================================ */
const SITE = {
  profile: {
    name: "Omar Mohamed Abdelrazik",
    title: "Senior Software Engineer | AI Engineer",
    location: "Cairo, Egypt",
    summary: "Software Engineer with 5+ years of production experience in backend and mobile, now building LLM applications, RAG pipelines, multi-agent LangGraph workflows and agent evaluation with DeepEval through public projects. Hands-on infrastructure experience with Docker, CI/CD on Azure DevOps, AWS and Google Cloud Run. M.Sc. in Data Science and AI in progress.",
    about: [
      "I started as a mobile and full-stack engineer, building Flutter apps and Python backends for fintech, insurance and enterprise clients. That background means I think about deployment, monitoring and maintainability from the first day of an AI project.",
      "At Rasan I built an end-to-end RAG chatbot pipeline for the Tameeni app, and that moved me toward AI engineering full time. Today I focus on agent architectures, retrieval and evaluation, and I am completing an M.Sc. in Data Science and AI."
    ],
    education: [
      { name: "M.Sc. in Data Science and AI", where: "Cairo University", when: "2026 - Present", note: "in progress" },
      { name: "B.Sc. in Computer Engineering", where: "Modern Academy for Engineering and Technology", when: "2015 - 2020", note: "" }
    ],
    training: [
      { name: "Data Science Nanodegree", where: "Udacity", when: "" },
      { name: "Data Science Internship", where: "DEPI", when: "Nov 2024 - May 2025" },
      { name: "Data Science Internship", where: "ALX", when: "Jun 2023 - Sep 2024" }
    ],
    languages: "Arabic (native), English (professional)"
  },
  contact: {
    email:    "engomar.mohamed7@gmail.com",
    phone:    "+201004709870",        // used for the tel: link
    phoneText:"+20 100 470 9870",     // how it is shown on the page
    linkedin: "https://www.linkedin.com/in/omar-mohamed-476963112",
    github:   "https://github.com/OmarMohamed7",
    cv:       "Omar-Mohamed-AI-Engineer.pdf"  // rebuilt automatically by GitHub Actions; or paste a public Google Drive link here
  },
  projects: [
    {
      size: "span6 split",
      title: "Insurance Claims Triage",
      kind: "LangGraph pipeline · live on Google Cloud Run",
      summary: "A multi-step pipeline that triages insurance claims: it extracts structured data from raw submissions, scores fraud risk, checks policy coverage, and sends each claim to an automated decision or a human reviewer.",
      facts: [
        "Five-step LangGraph workflow: Intake, Fraud Risk, Policy Retrieval, Adjudication and Human Escalation. LLMs run only where needed and the rest is rule-based, so every decision stays auditable",
        "Fraud risk comes from an XGBoost classifier; policy retrieval is hybrid Qdrant and BM25 search over policy documents",
        "Asks the claimant for missing fields, pauses, and resumes from a Postgres checkpoint",
        "Has evaluation scripts for retrieval, extraction, clarification and RAGAS"
      ],
      flow: "claims",
      stack: ["LangGraph","XGBoost","Qdrant","BM25","FastAPI","Streamlit","Postgres","Cloud Run"],
      cv: [
        "Built a five-step LangGraph workflow (intake, fraud risk, policy retrieval, adjudication, human escalation). LLMs run only where needed and the rest is rule-based, so every decision can be audited.",
        "Fraud risk is scored by an XGBoost classifier; policy retrieval is hybrid Qdrant and BM25 search over policy documents.",
        "The workflow asks the claimant for missing fields, pauses, and resumes from a Postgres checkpoint.",
        "Wrote evaluation scripts for retrieval, extraction, clarification and RAGAS; deployed on Google Cloud Run."
],
      demo: "https://claims-ui-359388058343.europe-west1.run.app/",
      repo: "https://github.com/OmarMohamed7/claims-triage"
    },
    {
      size: "span6 split",
      title: "Learning Coach",
      kind: "LangGraph multi-agent assistant · live on Render",
      summary: "Plans a curriculum, waits for human approval, then teaches and quizzes. Runs pause and resume because state is checkpointed in Postgres.",
      facts: [
        "Five-step workflow: Curriculum Planner, Human Approval, Explainer, Quiz Generator, Progress Coach",
        "PostgreSQL checkpointing for pause and resume, plus agent versioning",
        "MCP tool servers for filesystem and memory access",
        "Delegates to a CrewAI agent across frameworks (A2A), traced with Langfuse"
      ],
      flow: "coach",
      stack: ["LangGraph","MCP","A2A","CrewAI","PostgreSQL","Langfuse","Chainlit"],
      cv: [
        "Built a LangGraph workflow of five agents (Curriculum Planner, Human Approval, Explainer, Quiz Generator, Progress Coach) with PostgreSQL (Supabase) checkpointing for pause and resume and agent versioning.",
        "Added a human approval step and one-question-at-a-time quizzes using LangGraph interrupts, with unit tests that check each answer is graded exactly once.",
        "Integrated MCP tool servers for filesystem and memory, A2A delegation of quiz generation to a CrewAI agent, and Langfuse tracing of every LLM and tool call."
],
      demo: "https://learning-coach-g7go.onrender.com/",
      repo: "https://github.com/OmarMohamed7/Learning-Coach"
    },
    {
      size: "span6 wide",
      title: "Research Assistant",
      kind: "GraphRAG built from scratch · in progress",
      summary: "My own implementation of Microsoft's GraphRAG architecture over 148 machine learning papers. It answers questions with citations to the paper and page.",
      facts: [
        "Built from the full text of arXiv papers: the PDFs are parsed, chunked and embedded with BGE-M3 into Neo4j. A local LLM extracts entities and relationships, which are merged into a knowledge graph (442 entities and 359 relationships so far, from 5 papers)",
        "Questions are answered by local search (closest passages plus the graph facts around their entities) or global search (summaries of detected communities), with a local Llama 3.1 model writing the answer",
        "On a 15-question test set, 90% of answers cited a valid source and 67% were correct, at about 7.5 seconds per answer"
      ],
      stack: ["GraphRAG","Neo4j","Ollama","BGE-M3","FastAPI","Pydantic","Python"],
      cv: [
        "Implemented Microsoft's GraphRAG architecture from scratch: arXiv PDFs are parsed, chunked and embedded with BGE-M3 into Neo4j, and a local LLM extracts entities and relationships (442 entities and 359 relationships from 5 papers).",
        "Answers questions by local search (nearest passages plus graph facts) or global search (community summaries) with a local Llama 3.1 model, citing paper and page.",
        "On a 15-question test set, 90% of answers cited a valid source and 67% were correct, at about 7.5 seconds per answer."
],
      demo: "",
      repo: "https://github.com/OmarMohamed7/research-assistant-graph-rag"
    },
    {
      size: "span6 wide",
      title: "E-Learning Platform with HLS Streaming",
      kind: "Mobile and backend · in progress",
      summary: "A Flutter e-learning app that plays video with HTTP Live Streaming, backed by a FastAPI service that prepares the video for adaptive playback.",
      facts: [
        "FFmpeg converts each video into HLS segments at several qualities",
        "The player offers Auto, 720p, 360p and 240p, so playback adapts to the network",
        "Flutter client with Riverpod state management",
        "FastAPI backend with PostgreSQL"
      ],
      stack: ["Flutter","Riverpod","FastAPI","PostgreSQL","FFmpeg","HLS"],
      cvSkip: true,
      cv: [
        "Flutter client with Riverpod and a FastAPI and PostgreSQL backend (in progress).",
        "FFmpeg converts each video into HLS segments at several qualities; the player offers Auto, 720p, 360p and 240p so playback adapts to the network."
],
      demo: "",
      repo: "https://github.com/OmarMohamed7/e-learning-app"
    },
    {
      size: "span2", minor: true,
      title: "Customer Support Refund Agent - Agent Evaluation",
      cardTitle: "Refund Agent Evaluation",
      kind: "Evaluation",
      summary: "A customer-support refund agent built with LangChain and Postgres, then evaluated with DeepEval.",
      stack: ["LangChain","PostgreSQL","Ollama","DeepEval"],
      cv: [
        "Built a refund agent that checks purchase history in PostgreSQL, applies a 30-day policy, calculates full or partial refunds, and opens a ticket only after every validation passes.",
        "Took customer identity from trusted context, not message text, and tested against prompt injection.",
        "Evaluated with DeepEval over 5 scenarios: 92% Task Completion, 88% Tool Correctness, 84% Argument Correctness (small test set)."
      ],
      repo: "https://github.com/OmarMohamed7/AI-Agent-Evaluation"
    },
    {
      size: "span2", minor: true,
      title: "Customer Churn Prediction",
      cardTitle: "Churn Prediction",
      kind: "Data science",
      summary: "An end-to-end churn model with a Streamlit dashboard of churn drivers and feature importance.",
      stack: ["scikit-learn", "XGBoost", "Streamlit"],
      cv: [
        "Ran an end-to-end data science workflow (feature engineering, chi-square and correlation analysis, model evaluation) and deployed a Streamlit dashboard of churn drivers and feature importance.",
        "Compared Random Forest and XGBoost with cross-validation and ROC-AUC, reaching 87% held-out accuracy, and chose the model on the business cost of false negatives."
],
      demo: "https://churnn.streamlit.app",
      repo: "https://github.com/OmarMohamed7/Churn"
    },
    {
      size: "span2", minor: true,
      title: "Question-Answering RAG Application",
      cardTitle: "Question-Answering RAG",
      kind: "RAG",
      summary: "An async FastAPI service that answers questions from uploaded PDF and text files.",
      stack: ["FastAPI", "OpenAI", "Qdrant", "PostgreSQL"],
      cv: [
        "Built an async FastAPI RAG service with endpoints to upload and process PDF and text files, index chunks into a vector database, search, and answer questions grounded in the retrieved context.",
        "Tuned chunk size (512 to 2048), overlap (0 to 200) and top-k (3 to 10) with LangChain RecursiveCharacterTextSplitter to improve retrieval quality.",
        "Made the LLM layer provider-agnostic (OpenAI or Cohere by configuration), put the vector store behind an interface with a Qdrant implementation, and stored metadata in PostgreSQL with async SQLAlchemy and Alembic.",
        "Added English and Arabic prompt templates that restrict answers to the retrieved documents."
],
      demo: "",
      repo: "https://github.com/OmarMohamed7/mini-rag"
    },
    {
      size: "span3", minor: true,
      title: "Agentic Retail Intelligence Platform",
      cardTitle: "Retail Intelligence Agent",
      kind: "Agents",
      summary: "A multi-agent workflow that routes retail questions across RAG, SQL and hybrid retrieval.",
      stack: ["LangGraph", "NL-to-SQL", "Ollama"],
      cv: [
        "Built a LangGraph multi-agent workflow with dynamic routing across RAG, SQL and hybrid retrieval strategies.",
        "Implemented an NL-to-SQL pipeline with constraint extraction, query execution and automated error-repair loops.",
        "Ran local LLM inference with Ollama to keep data on-premise for privacy and compliance."
],
      demo: "",
      repo: "https://github.com/OmarMohamed7/retail-ai-agent"
    },
    {
      size: "span3", minor: true,
      title: "Multi-server MCP agent",
      kind: "MCP",
      summary: "An agent connected to a stdio math server and a streamable-HTTP weather server, with FAISS-based semantic tool selection.",
      repo: ""
    }
  ],
  experience: [
    {
      now: true,
      when: "May 2026 - Present",
      role: "Senior Software Engineer (Contract)",
      org: "ESC Tech Hub",
      points: [
        "Building the Flutter app for a ride-hailing platform, with live location tracking over SignalR"
      ]
    },
    {
      when: "Dec 2024 - May 2026",
      role: "Senior Software Engineer",
      org: "Rasan (Tameeni insurance aggregator)",
      points: [
        "Built an end-to-end pipeline for a RAG chatbot feature and tested the AI features added to the app",
        "Built and maintained Tameeni, a motor-insurance app with 1M+ downloads",
        "Reduced Tameeni crash rates by 40% using observability tools (Sentry, UXCam) to find issues, and optimized state management to fix them",
        "Automated CI/CD on Azure DevOps; used AI-assisted workflows (Claude Code, Cursor, MCP) in daily work"
      ],
      links: [
        { label: "Tameeni on Google Play", url: "https://play.google.com/store/apps/details?id=tameeni.com" },
        { label: "Tameeni on App Store", url: "https://apps.apple.com/us/app/id1501339487" }
      ]
    },
    {
      when: "2024 - 2025",
      role: "Senior Software Engineer (Freelance)",
      org: "ESC Tech Hub",
      points: [
        "Built an EMV card processing MVP for SUNMI POS devices",
        "Worked across the app and the backend, including encryption of requests and responses between the two"
      ]
    },
    {
      when: "May 2021 - Dec 2024",
      role: "Full-Stack Software Engineer",
      org: "Shelter Technology",
      points: [
        "Built Python backend APIs and the client for a government traffic violations system handling 100k+ records",
        "Used database migrations and Redis in the backend services",
        "Led a team of 2 engineers and weekly Clean Architecture and TDD sessions, raising code quality by 20%",
        "Shipped a fitness platform with subscriptions, GraphQL and payments, and a secure file-sharing app with AES encryption"
      ]
    },
    {
      when: "Jun 2020 - May 2021",
      role: "Software Developer",
      org: "Override Startup Software House",
      points: [
        "Built e-commerce applications with reusable components that reduced bugs by 25%"
      ]
    }
  ],
  skills: [
    { group: "LLM and Agents", items: ["Generative AI","LLMs","Prompt Engineering","LangGraph","LangChain","CrewAI","Multi-Agent Systems","MCP (Model Context Protocol)","A2A (Agent2Agent protocol)","Tool Calling","Structured Outputs","Ollama"] },
    { group: "RAG and Retrieval", items: ["RAG (Retrieval-Augmented Generation)","Graph RAG","Vector Databases","Hybrid Search (Vector + BM25)","Embeddings","Chunking","Qdrant","Neo4j","FAISS","Pinecone"] },
    { group: "Evaluation and Observability", items: ["LLM Evaluation","DeepEval","LLM-as-Judge","Langfuse","LangSmith"] },
    { group: "Machine Learning", items: ["scikit-learn","XGBoost","pandas","NumPy"] },
    { group: "Backend, Cloud and Infrastructure", items: ["Python (FastAPI)","PostgreSQL","Supabase","Redis","REST","GraphQL","Docker","Docker Compose","AWS (EC2, S3)","Google Cloud Platform (GCP) Cloud Run","Render","CI/CD (Azure DevOps)"] },
    { group: "Mobile", items: ["Flutter","Dart","Riverpod","BLoC","Clean Architecture","Kotlin","SignalR (real-time)","HLS video streaming"] }
  ]
};
