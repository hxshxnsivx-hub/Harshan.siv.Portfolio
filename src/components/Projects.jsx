import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const PROJECTS = [
  {
    id: "aurora",
    title: "AURORA",
    tagline: "Adaptive Multi‑Agent Learning Orchestrator",
    points: [
      "AI-powered adaptive learning platform using a multi-agent system.",
      "Generates personalized paths & curates resources from YouTube and GitHub.",
      "Syncs tasks with Calendar & Notion, continuously adjusting difficulty."
    ],
    tags: ["LangGraph", "FastAPI", "Next.js", "PostgreSQL", "Redis", "Pinecone"],
    link: "https://github.com/hxshxnsivx-hub/Aurora-Adaptive-Multri-Agent-Learning-Orchestrato"
  },
  {
    id: "aurora-qb",
    title: "AURORA Assess",
    tagline: "Multi‑Agent Exam Generation & Evaluation",
    points: [
      "Intelligent exam generation, automated evaluation, and remediation.",
      "Grades responses using hybrid rules and LLMs.",
      "Performance feedback loops into the learner's roadmap."
    ],
    tags: ["Next.js", "FastAPI", "pgvector", "MinIO", "Multi-Agent"],
    link: "https://github.com/hxshxnsivx-hub/AURORA-QB"
  },
  {
    id: "bharath-tax-mitra",
    title: "Bharath‑Tax‑Mitra",
    tagline: "AI‑Assisted Tax & Compliance Advisor",
    points: [
      "Simplifies Indian tax concepts using LLMs, RAG, and domain logic.",
      "Scenario exploration for deductions and regime choices.",
      "Vector search over curated tax docs with explicit guardrails."
    ],
    tags: ["React", "FastAPI", "LangChain", "RAG", "GPT"],
    link: "https://github.com/hxshxnsivx-hub/Bharath-tax-mitra"
  },
  {
    id: "decentralized-kg",
    title: "Decentralized Knowledge Graph",
    tagline: "Construction & Reasoning",
    points: [
      "Experimental framework for building decentralized knowledge graphs.",
      "Reasoning over distributed sources with LLMs and embeddings.",
      "Ingestion, reconciliation, and query agents for shared knowledge."
    ],
    tags: ["Knowledge Graph", "LLMs", "Agents"],
    link: "https://github.com/hxshxnsivx-hub/Decentralized-Knowledge-Graph-Construction-Reasoning"
  },
  {
    id: "supply-chain",
    title: "Distributed Supply Chain",
    tagline: "Resilience & Self‑Healing Networks",
    points: [
      "Agentic prototype modeling supply chain entities as a network.",
      "Explores self-healing behaviors under disruption.",
      "Agents coordinate reroutes and active mitigation strategies."
    ],
    tags: ["Agentic Modeling", "Supply Chain", "Networks"],
    link: "https://github.com/hxshxnsivx-hub/Distributed-Supply-Chain-Resilience-Self-Healing-Networks"
  },
  {
    id: "policy-copilot",
    title: "Policy-Aware AI Copilot",
    tagline: "AI Compliance & Decision Support",
    points: [
      "Natural-language query flows for Indian startup policies.",
      "Surfaces relevant guidelines, clauses, and caveats via RAG.",
      "Designed as a transparent decision-support tool, not legal advice."
    ],
    tags: ["LLMs", "AI Agents", "RAG", "Next.js", "FastAPI"],
    link: ""
  }
];

const Projects = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col z-10 py-12">
      <div className="animate-on-scroll w-full mb-16">
        <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
          Featured
          <br/>
          <span className="text-studio-gold italic">Projects</span>
        </h2>
        <p className="text-lg text-studio-muted max-w-2xl">
          AI-powered platforms and assistants I've built from concept to deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {PROJECTS.map((project, index) => (
          <div
            key={project.id}
            className="animate-on-scroll studio-card studio-card-hover p-8 w-full flex flex-col justify-between interactive"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-studio-champagne transition-colors">
                {project.title}
              </h3>
              <p className="text-studio-champagne mb-4 font-semibold text-sm">
                {project.tagline}
              </p>
              {project.points && (
                <ul className="list-disc list-outside ml-4 text-sm text-studio-cream mb-8 font-light space-y-2">
                  {project.points.map((point, i) => (
                    <li key={i} className="pl-1 leading-snug">{point}</li>
                  ))}
                </ul>
              )}
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 text-xs font-semibold text-studio-black bg-studio-gold/80 rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-10 flex items-center justify-between">
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-studio-gold hover:text-studio-champagne transition-colors group/btn uppercase">
                  View on GitHub
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-2 transition-transform" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-studio-muted uppercase">
                  Conceptual Prototype
                </span>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-studio-muted hover:text-studio-gold transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
