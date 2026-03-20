import React from 'react';
import { Medal, CheckCircle } from 'lucide-react';

const INTERNSHIPS = [
  {
    title: "Machine Learning Intern",
    company: "Corizo",
    details: [
      "Supervised & unsupervised ML tasks using Python, scikit-learn, and data preprocessing.",
      "Evaluated models for prediction and classification on real-style datasets."
    ]
  },
  {
    title: "Cloud Computing Intern",
    company: "Corizo",
    details: [
      "Designed cloud architectures using compute, storage, and serverless services.",
      "Deployed APIs and applications focusing on scalability and reliability."
    ]
  },
  {
    title: "AI Developer Intern",
    company: "Corizo",
    details: [
      "Developed AI components combining classic ML with LLM/NLP techniques.",
      "Experimented with integrating model outputs into functional applications."
    ]
  }
];

const GUVI_CERTS = [
  {
    category: "Core ML, DL & LLMs",
    items: [
      { title: "Intro to Machine Learning", desc: "Python, NumPy, Pandas, scikit-learn, classical ML (regression, trees, ensembles, clustering)" },
      { title: "AI Fundamentals", desc: "evaluation (cross-validation, precision/recall/F1, ROC-AUC), error analysis" },
      { title: "Neural Networks & Deep Learning", desc: "training, regularization, hyperparameter tuning" },
      { title: "TensorFlow & PyTorch", desc: "model building, training, deployment basics" },
      { title: "LLMs & Prompt Engineering", desc: "GPT-style APIs, open-source LLMs, embeddings, text generation, summarization, Q&A" }
    ]
  },
  {
    category: "Agents, RAG & Orchestration",
    items: [
      { title: "AI Agents & Agentic AI", desc: "tool-calling agents, long-running assistants with memory & state" },
      { title: "Multi-Agent Orchestration", desc: "planner-executor graphs, multi-agent workflows (LangChain & LangGraph)" },
      { title: "RAG Systems & Vector Search", desc: "chunking, retrieval chains, rerankers, FAISS/Pinecone/Chroma, groundedness checks" }
    ]
  },
  {
    category: "NLP, Data, Web Scraping & KGs",
    items: [
      { title: "Applied NLP", desc: "text classification, intent detection, NER, sentiment; spaCy, NLTK, sentence-transformers" },
      { title: "Data Analytics & Visualization", desc: "SQL (joins, windows, aggregations), dashboards, EDA" },
      { title: "Web Scraping & Data Collection", desc: "requests/BeautifulSoup, browser automation for ML/RAG datasets" },
      { title: "Knowledge Graphs for AI", desc: "entity/relation extraction, schema-light KG construction, LLM-assisted reasoning" }
    ]
  },
  {
    category: "Production, MLOps & Full-Stack",
    items: [
      { title: "FastAPI for ML/LLM APIs", desc: "async endpoints, streaming, REST design, auth basics" },
      { title: "Docker & Cloud Deployment", desc: "containerizing services/models, deploying to AWS-style clouds / PaaS" },
      { title: "MLOps Foundations", desc: "experiment tracking, model versioning, logging/monitoring, latency & cost optimization" },
      { title: "React/Next.js & Tailwind", desc: "component UIs, responsive layouts, basic 3D/motion (Framer Motion, React Three Fiber)" }
    ]
  },
  {
    category: "Engineering Practices & Tools",
    items: [
      { title: "Data Structures & Algorithms", desc: "problem-solving foundations" },
      { title: "Git & GitHub Workflow", desc: "branching, PRs, reviews" },
      { title: "Linux & Developer Tools", desc: "terminal, VS Code / PyCharm, debugging with logs & metrics" },
      { title: "Testing & CI/CD Basics", desc: "unit tests, reproducible environments, simple pipelines" },
      { title: "Responsible AI", desc: "bias, privacy, safety, documenting limitations" }
    ]
  }
];

const Timeline = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col z-10 py-12">
      <div className="animate-on-scroll w-full mb-16">
        <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
          Experience
          <br/>
          <span className="text-studio-gold italic">&amp; Learning</span>
        </h2>
      </div>

      <div className="flex flex-col gap-12 w-full">
        {/* Internships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {INTERNSHIPS.map((internship, idx) => (
            <div
              key={idx}
              className="animate-on-scroll relative w-full"
            >
              <div className="studio-card studio-card-hover p-8 md:p-10 relative z-10 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Medal className="w-5 h-5 text-studio-gold" />
                  <span className="text-studio-gold font-bold uppercase tracking-widest text-xs">{internship.company}</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-6">
                  {internship.title}
                </h3>
                <ul className="space-y-4">
                  {internship.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-3 text-studio-cream font-light text-sm">
                      <CheckCircle className="w-4 h-4 text-studio-muted shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* GUVI Certs Node */}
        <div className="animate-on-scroll relative w-full mt-8">
          <div className="studio-card studio-card-hover interactive p-8 md:p-12 relative z-10 border-studio-gold/50 shadow-[0_0_30px_rgba(201,168,76,0.15)]">
            <div className="mb-10 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold font-display text-studio-gold mb-3">GUVI Skills &amp; Certifications</h3>
              <p className="text-studio-muted tracking-wide text-sm md:text-base">Structured, hands‑on training across the full AI stack.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
              {GUVI_CERTS.map((certGroup, idx) => (
                <div key={idx} className="flex flex-col gap-5">
                  <h4 className="text-white font-bold tracking-widest uppercase text-[11px] md:text-xs border-b border-studio-gold/30 pb-3 h-10 flex items-center">
                    {certGroup.category}
                  </h4>
                  <div className="flex flex-col gap-3.5">
                    {certGroup.items.map((item, i) => (
                      <div key={i} className="text-sm">
                        <span className="text-studio-champagne font-semibold mr-2">{item.title}</span>
                        <span className="text-studio-cream/80 font-light text-xs leading-relaxed hidden sm:inline">– {item.desc}</span>
                        <div className="text-studio-cream/80 font-light text-xs leading-relaxed mt-1 sm:hidden">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
