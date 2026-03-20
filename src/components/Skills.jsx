import React from 'react';

const SKILLS_DATA = [
  {
    title: "1. Core ML, DL & LLMs",
    tags: [
      "Python, Java, JavaScript",
      "NumPy, Pandas, scikit-learn",
      "Classical ML: regression, tree-based models, clustering",
      "Deep learning with PyTorch & TensorFlow",
      "Neural networks: training, regularization, tuning",
      "Model evaluation: cross-validation, precision/recall, ROC-AUC",
      "LLMs: GPT-style APIs and open-source models",
      "Transformers & embeddings for text generation, summarization"
    ]
  },
  {
    title: "2. Agents, RAG & Orchestration",
    tags: [
      "LangChain, LangGraph",
      "Multi-agent orchestration, planner-executor patterns",
      "Tool-calling agents (search, code, APIs)",
      "Long-running conversational agents with memory",
      "RAG pipelines: chunking, retrieval chains, rerankers",
      "Vector databases: FAISS, Pinecone, Chroma",
      "Groundedness & hallucination control"
    ]
  },
  {
    title: "3. NLP, Data, Web Scraping & Knowledge Graphs",
    tags: [
      "NLP tasks: text classification, intent detection, NER",
      "Transformer-based NLP (BERT, attention, tokenization)",
      "Semantic search & similarity with embeddings",
      "spaCy, NLTK, sentence-transformers",
      "SQL: joins, window functions, aggregations",
      "Data cleaning, feature engineering, ETL pipelines",
      "Web scraping & data collection: BeautifulSoup, Selenium",
      "Knowledge graph construction & reasoning",
      "Basic analytics and dashboards for outputs"
    ]
  },
  {
    title: "4. Production, MLOps & Full-Stack",
    tags: [
      "FastAPI for ML/LLM (async + streaming)",
      "REST API design, auth basics (JWT/OAuth2)",
      "Docker for containerized services",
      "Cloud deployment: AWS (EC2, S3, serverless)",
      "Basic MLOps: tracking, versioning, monitoring",
      "Latency & cost monitoring; retry/fallback strategies",
      "Databases: PostgreSQL, MongoDB, Redis",
      "React / Next.js, Tailwind CSS for AI frontends",
      "Framer Motion, React Three Fiber for 3D UI"
    ]
  },
  {
    title: "5. Engineering Practices & Tools",
    tags: [
      "Data structures & algorithms",
      "Git & GitHub (branches, PRs, code review)",
      "Linux terminal, VS Code / PyCharm",
      "Testing mindset for Python/JS, debugging with logs",
      "CI/CD basics; reproducible environments",
      "Documentation: Markdown, architecture diagrams",
      "Responsible AI awareness: bias, privacy, limitations"
    ]
  }
];

const Skills = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col z-10 py-12">
      <div className="animate-on-scroll w-full mb-16">
        <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
          Tech Stack
          <br/>
          <span className="text-studio-gold italic">&amp; Skills</span>
        </h2>
        <p className="text-lg text-studio-muted max-w-2xl">
          From core machine learning to scalable multi-agent systems, here is the full stack I use to ship intelligent, production-ready AI applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {SKILLS_DATA.map((category, index) => (
          <div
            key={category.title}
            className={`animate-on-scroll studio-card studio-card-hover p-8 w-full flex flex-col justify-start group interactive ${
              index === 4 ? "md:col-span-2 xl:col-span-1" : ""
            }`}
          >
            <h3 className="text-xl font-display font-medium text-white mb-6 group-hover:text-studio-champagne transition-colors">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.tags.map(tag => (
                <span 
                  key={tag}
                  className="skill-pill skill-pill-hover interactive text-sm py-1.5 px-3"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
