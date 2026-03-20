import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const CASES = [
  {
    id: "bharat-learn",
    title: "Bharat Learn",
    role: "Solo full-stack + AI developer",
    overview: "An adaptive learning platform designed to generate personalized study paths dynamically. By interacting with a conversational agent, students receive customized curricula built from curated resources.",
    tech: "LLMs, LangGraph, RAG, Next.js, FastAPI, AWS",
    features: [
      "Conversational onboarding with multi-turn context",
      "Dynamic roadmap generation using LangGraph planning agents",
      "RAG pipeline retrieving vetted educational materials",
      "Cloud-native deployment ensuring scalablity and low latency"
    ],
    outcome: "Successfully demoed to 50+ students with a 90% positive feedback rate on roadmap accuracy."
  },
  {
    id: "ai-assistant",
    title: "Enhanced AI Personalised Assistant",
    role: "AI Systems Engineer",
    overview: "An agentic assistant capable of multi-step reasoning, tool execution, and memory retention. Unlike simple chatbots, it actively plans and executes multi-stage tasks over time.",
    tech: "LangChain, AI Agents, Python, React, PostgreSQL",
    features: [
      "Persistent memory utilizing PostgreSQL with pgvector",
      "Tool calling capabilities (Web search, Calendar execution)",
      "Chain-of-thought logical breakdowns before action execution",
      "React-based modular interface with streaming responses"
    ],
    outcome: "Reduced daily task-planning friction by automating scheduling and research aggregation."
  },
];

const CaseStudies = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col z-10 py-12">
      <div className="animate-on-scroll w-full mb-16">
        <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
          Case
          <br/>
          <span className="text-studio-gold italic">Studies</span>
        </h2>
        <p className="text-lg text-studio-muted max-w-2xl">
          Deep dives into the architecture, challenges, and outcomes of my flagship AI systems.
        </p>
      </div>

      <div className="w-full flex flex-col gap-16">
        {CASES.map((study, idx) => (
          <div key={study.id} id={`case-study-${study.id}`} className="w-full flex">
            <div className="flex flex-col lg:flex-row gap-8 w-full animate-on-scroll">
              {/* Left Panel: Context */}
              <div className="studio-card studio-card-hover interactive p-10 md:p-14 relative overflow-hidden flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-studio-gold font-mono text-sm mb-4 tracking-widest uppercase">Case Study / 0{idx + 1}</div>
                  <h3 className="text-4xl md:text-5xl font-bold font-display text-white mb-2">
                    {study.title}
                  </h3>
                  <div className="text-studio-muted font-medium mb-8 pb-4 border-b border-studio-gold/15 uppercase tracking-widest text-xs">
                    Role: {study.role}
                  </div>
                  <p className="text-studio-cream text-lg leading-relaxed mb-8 font-light">
                    {study.overview}
                  </p>
                </div>
                <p className="text-studio-black font-semibold bg-studio-gold p-5 rounded-lg mt-auto shadow-[0_0_20px_rgba(201,168,76,0.2)]">
                  {study.outcome}
                </p>
              </div>

              {/* Right Panel: Data */}
              <div className="studio-card studio-card-hover interactive p-10 md:p-14 flex-1 flex flex-col justify-center animate-on-scroll border-l border-studio-gold/10 lg:border-l-0">
                <h4 className="text-sm font-bold text-studio-muted mb-4 uppercase tracking-widest">
                  Technical Architecture
                </h4>
                <div className="text-studio-champagne font-mono text-sm mb-10 bg-[#0a0a0a] p-5 rounded-lg border border-studio-gold/20 shadow-inner">
                  <span className="text-studio-muted">Stack // </span> {study.tech}
                </div>

                <h4 className="text-sm font-bold text-studio-muted mb-6 uppercase tracking-widest">
                  Key Features
                </h4>
                <ul className="space-y-5">
                  {study.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-4 text-studio-cream font-light">
                      <CheckCircle2 className="w-5 h-5 text-studio-gold shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
