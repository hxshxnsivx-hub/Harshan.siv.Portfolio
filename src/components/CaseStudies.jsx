import React from 'react';
import { CheckCircle2, Target, Lightbulb, Zap, Rocket } from 'lucide-react';

const CASES = [
  {
    id: "aurora",
    title: "AURORA",
    role: "Lead Developer",
    context: "Students are overwhelmed by unstructured content and struggle to turn it into a focused plan. Static roadmaps don't adapt to pace or constraints.",
    solution: "An adaptive learning orchestrator using a multi-agent system to understand goals, generate roadmaps, curate resources, and adjust dynamically.",
    tech: "Next.js, FastAPI, LangGraph, PostgreSQL, Redis, Pinecone, LLMs",
    architecture: [
      "Agents: LangGraph with specialized agents (goal, curriculum, curator, reflection)",
      "Data: PostgreSQL (telemetry), Pinecone (embeddings for RAG)",
      "Integrations: Calendar, Notion, YouTube/GitHub APIs, ElevenLabs"
    ],
    impact: [
      "Designed a realistic production-style AI system with clear tool boundaries.",
      "Coordinated RAG, scheduling, and user feedback loops reliably."
    ]
  },
  {
    id: "aurora-qb",
    title: "AURORA Assess",
    role: "AI Engineer",
    context: "Students lack high-quality practice exams and fast feedback. Static generators don't control coverage or give deep feedback.",
    solution: "An intelligent exam engine that generates question papers, grades responses, and feeds analytics back into the learning plan.",
    tech: "Next.js, FastAPI, PostgreSQL (pgvector), Redis, MinIO, LLMs",
    architecture: [
      "Agents: Question selection, difficulty balancing, grading, and analytics",
      "LLMs: GPT-style models for generation and free-form hybrid grading",
      "Infra: Docker Compose stack for robust local deployment"
    ],
    impact: [
      "Built a closed-loop learning system: generate → evaluate → analyze → adjust.",
      "Implemented property-based testing to validate scoring logic."
    ]
  },
  {
    id: "conversational-bots",
    title: "Conversational AI Bots",
    role: "AI Systems Builder",
    context: "Dashboards aren't enough; learners want to talk to the system to ask for tests, understand mistakes, and get natural language explanations.",
    solution: "A suite of conversational bots around AURORA exposing agentic capabilities and RAG layers through a chat interface.",
    tech: "React, Next.js, OpenAI/Claude, LangChain, RAG",
    architecture: [
      "RAG: Semantic search and vector retrieval over question banks and solutions",
      "Orchestration: Delegates to exam generator or planner agents as tools",
      "Frontend: Next.js UIs with streaming response support"
    ],
    impact: [
      "Designed tool-calling agents that safely trigger backend actions.",
      "Mastered context-window management and summarizing history."
    ]
  },
  {
    id: "tax-mitra",
    title: "Bharath-Tax-Mitra",
    role: "AI Developer",
    context: "Indian tax regulations are complex. Individuals over-rely on generic blogs or pay for basic help.",
    solution: "An AI assistant that helps users understand tax rules and explore 'what-if' scenarios in plain language via curated RAG.",
    tech: "FastAPI, LangChain, AI Agents, React, Next.js",
    architecture: [
      "LLM & RAG: Embeddings over curated tax docs, FAQs, and examples",
      "Frontend: Chat interface with guided flows (regime comparison)",
      "Guardrails: Strict prompt enforcement against giving legal advice"
    ],
    impact: [
      "Applied RAG in a high-stakes domain with careful prompt disclaimers.",
      "Built domain-specific datasets (scraping, cleaning, chunking)."
    ]
  },
  {
    id: "decentralized-kg",
    title: "Decentralized Knowledge Graph",
    role: "Researcher",
    context: "AI systems over unstructured text struggle with complex reasoning. Manual knowledge graph construction is expensive.",
    solution: "A framework where agents and LLMs securely construct and maintain a knowledge graph from distributed sources.",
    tech: "NLP, LLMs, Graph Storage, Structuring",
    architecture: [
      "Extraction: NLP/LLM pipelines for entity and relation extraction",
      "Storage: Graph-like data model with embeddings for nodes",
      "Reasoning: Query agents combining graph neighbors with raw text (RAG)"
    ],
    impact: [
      "Gained strong intuition for schema-light knowledge graphs.",
      "Experimented combining symbolic structure with sub-symbolic LLM methods."
    ]
  },
  {
    id: "supply-chain",
    title: "Supply Chain Resilience",
    role: "Simulation Engineer",
    context: "Supply chains are fragile. Classic optimization models ignore active agent-driven adaptation when disruptions propagate.",
    solution: "A prototype modeling supply chains as networks of agents exploring self-healing behavior under disruption.",
    tech: "Multi-Agent Systems, Graph Networks, Anomalies",
    architecture: [
      "Model: Graph representation of nodes with capacities, costs, lead times",
      "Agents: Local agents simulating decision-making under constraints",
      "Simulation: ML/LLM anomaly detection generating stress-test scenarios"
    ],
    impact: [
      "Strengthened understanding of multi-agent systems in physical logistics.",
      "Designed stateful simulations mapping AI to high-constraint domains."
    ]
  }
];

const CaseStudies = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col z-10 py-12">
      <div className="animate-on-scroll w-full mb-16 flex flex-col items-center text-center">
        <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
          Case <span className="text-studio-gold italic">Studies</span>
        </h2>
        <p className="text-lg text-studio-muted max-w-2xl">
          Deep dives into the architecture, challenges, and outcomes of my flagship AI systems.
        </p>
      </div>

      <div className="w-full flex flex-col gap-12">
        {CASES.map((study, idx) => (
          <div key={study.id} id={`case-study-${study.id}`} className="w-full animate-on-scroll relative">
            <div className="studio-card studio-card-hover interactive p-0 w-full flex flex-col xl:flex-row overflow-hidden isolate relative group">
              {/* Gold gradient accent on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-studio-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>

              {/* Left Panel: Context & Solution */}
              <div className="p-8 md:p-12 xl:w-5/12 border-b xl:border-b-0 xl:border-r border-studio-gold/10 relative z-10 bg-[#080808]/50 flex flex-col justify-between">
                <div>
                  <div className="text-studio-gold font-mono text-[11px] font-bold mb-4 tracking-[0.2em] uppercase">Case Study / 0{idx + 1}</div>
                  <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-8">
                    {study.title}
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 text-studio-gold text-[10px] font-bold uppercase tracking-widest mb-2"><Target className="w-4 h-4" /> Context</h4>
                      <p className="text-studio-cream font-light text-sm leading-relaxed">{study.context}</p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-studio-gold text-[10px] font-bold uppercase tracking-widest mb-2"><Lightbulb className="w-4 h-4" /> Solution</h4>
                      <p className="text-white font-light text-sm leading-relaxed">{study.solution}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel: Architecture & Impact */}
              <div className="p-8 md:p-12 xl:w-7/12 relative z-10 flex flex-col justify-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Architecture */}
                  <div>
                    <h4 className="flex items-center gap-2 text-studio-champagne text-[10px] font-bold uppercase tracking-widest mb-4"><Zap className="w-4 h-4" /> Architecture</h4>
                    <div className="text-studio-champagne font-mono text-[11px] mb-6 bg-[#0a0a0a] p-3 rounded border border-studio-gold/20 shadow-inner block w-full truncate">
                      <span className="text-studio-muted">Stack // </span> {study.tech}
                    </div>
                    <ul className="space-y-4">
                      {study.architecture.map((item, aIdx) => {
                        const [boldPart, ...restArr] = item.split(': ');
                        const rest = restArr.join(': ');
                        return (
                          <li key={aIdx} className="flex items-start gap-3 text-studio-cream font-light text-sm leading-snug">
                            <span className="text-studio-gold shrink-0 mt-0.5 text-xs">▹</span>
                            {rest ? <span><strong className="text-white font-medium">{boldPart}:</strong> {rest}</span> : <span>{item}</span>}
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {/* Impact */}
                  <div>
                    <h4 className="flex items-center gap-2 text-studio-champagne text-[10px] font-bold uppercase tracking-widest mb-4"><Rocket className="w-4 h-4" /> Impact & Learnings</h4>
                    <ul className="space-y-5 mt-2">
                      {study.impact.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-4 text-studio-cream font-light text-sm leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-studio-gold shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
