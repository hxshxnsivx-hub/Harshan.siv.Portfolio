import React from 'react';

const About = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col z-10 py-12">
      <div className="animate-on-scroll w-full mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
            About Me &amp;
            <br/>
            <span className="text-studio-gold italic">What I'm Building</span>
          </h2>
          <p className="text-lg text-studio-muted max-w-2xl">
            I don't think of myself as just a student anymore—I think of myself as an AI/LLM systems builder.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        
        {/* Main "Who I Am" / Intro - takes 2 cols on lg */}
        <div className="animate-on-scroll lg:col-span-2 studio-card studio-card-hover interactive p-8 md:p-10 flex flex-col justify-between gap-6 h-full">
          <div>
            <h3 className="text-2xl font-bold font-display text-studio-gold mb-6">Who I Am</h3>
            <p className="text-studio-cream font-light leading-relaxed mb-4">
              I'm <strong className="text-white font-medium">HarshanSiva S.N</strong>, a 3rd year B.Tech AI &amp; ML student at Karunya Institute of Technology and Sciences in Coimbatore. 
            </p>
            <p className="text-studio-cream font-light leading-relaxed">
              Unlike most peers who learn in isolation, I've built and shipped real AI systems: <b>AURORA</b> (an adaptive learning platform orchestrated by multi-agent LangGraph workflows), <b>AURORA Assess</b>, a <b>Policy-Aware AI Copilot</b>, and <b>Bharath-Tax-Mitra</b>. These aren't GitHub repos sitting dormant—they're systems I designed, built, tested, and deployed end-to-end. That execution mindset is what separates me.
            </p>
          </div>
          <div className="mt-4 pt-6 border-t border-studio-gold/10">
            <h3 className="text-xl font-bold font-display text-white mb-4">The Invitation</h3>
            <p className="text-studio-cream font-light leading-relaxed mb-4">
              If you're building AI products, LLM applications, or agent systems, or if you need someone who can move fast, ship quality code, and own complex problems end-to-end—let's talk.
            </p>
            <p className="text-studio-gold font-bold">I'm ready to contribute from day one. I've done the work to prove it.</p>
          </div>
        </div>

        {/* Quick Facts - 1 col side panel */}
        <div className="animate-on-scroll lg:col-span-1 studio-card studio-card-hover interactive p-8 md:p-10 bg-studio-gold/5 border-studio-gold/20 flex flex-col gap-6 h-full">
          <h3 className="text-2xl font-bold font-display text-studio-gold">Quick Facts</h3>
          <ul className="space-y-5">
            <li className="flex flex-col gap-1.5">
              <span className="text-studio-champagne text-[10px] font-bold uppercase tracking-[0.2em]">Location</span>
              <span className="text-white font-light text-sm">Coimbatore, Tamil Nadu, India</span>
            </li>
            <li className="flex flex-col gap-1.5">
              <span className="text-studio-champagne text-[10px] font-bold uppercase tracking-[0.2em]">Education</span>
              <span className="text-white font-light text-sm">3rd Year B.Tech AI &amp; ML, Karunya Institute of Technology</span>
            </li>
            <li className="flex flex-col gap-1.5">
              <span className="text-studio-champagne text-[10px] font-bold uppercase tracking-[0.2em]">Focus</span>
              <span className="text-white font-light text-sm">LLMs, multi-agent systems, RAG, production AI architecture</span>
            </li>
            <li className="flex flex-col gap-1.5">
              <span className="text-studio-champagne text-[10px] font-bold uppercase tracking-[0.2em]">Internship Interests</span>
              <span className="text-white font-light text-sm">AI/ML, LLM applications, agent systems, data &amp; ML infra</span>
            </li>
            <li className="flex flex-col gap-1.5">
              <span className="text-studio-champagne text-[10px] font-bold uppercase tracking-[0.2em]">Availability</span>
              <span className="text-white font-light text-sm">Open to remote or on-site internships</span>
            </li>
          </ul>
        </div>

        {/* What I'm Focused On - Grid cell */}
        <div className="animate-on-scroll lg:col-span-3 studio-card studio-card-hover interactive p-8 md:p-10 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold font-display text-studio-gold mb-6">What I'm Focused On</h3>
            <p className="text-studio-cream font-light leading-relaxed mb-8 max-w-4xl">
              I explored breadth across machine learning, cloud, Android development, and full-stack engineering. But over the past year, I've zeroed in on what excites me most: large language models, multi-agent orchestration, and retrieval-augmented systems.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex flex-col gap-3">
                <span className="text-studio-champagne font-bold text-sm tracking-wide">Agentic AI Patterns</span>
                <span className="text-studio-cream/80 text-sm font-light leading-relaxed">Multi-agent reasoning, tool orchestration, stateful graph workflows using LangChain and LangGraph.</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-studio-champagne font-bold text-sm tracking-wide">RAG Systems</span>
                <span className="text-studio-cream/80 text-sm font-light leading-relaxed">Chunking strategies, semantic retrieval, reranking, vector DBs (FAISS, Pinecone), and evaluating hallucination.</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-studio-champagne font-bold text-sm tracking-wide">Prompt Engineering</span>
                <span className="text-studio-cream/80 text-sm font-light leading-relaxed">Few-shot learning, chain-of-thought, tool-calling patterns, and understanding why prompts break at scale.</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-studio-champagne font-bold text-sm tracking-wide">Production Thinking</span>
                <span className="text-studio-cream/80 text-sm font-light leading-relaxed">FastAPI deployments, Docker, PostgreSQL with pgvector, Redis caching, structured MLOps workloads.</span>
              </div>
            </div>
          </div>
        </div>

        {/* My Approach and Where I'm heading - 2 columns side by side */}
        <div className="animate-on-scroll lg:col-span-2 studio-card studio-card-hover interactive p-8 md:p-10 flex flex-col justify-between h-full">
          <div>
            <h3 className="text-2xl font-bold font-display text-studio-gold mb-6">My Approach</h3>
            <p className="text-studio-cream font-light leading-relaxed mb-6">
              I care about reliability and rigor. I ask questions most students don't:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-4 text-studio-cream font-light text-sm"><span className="text-studio-gold">▹</span> How do agents fail gracefully?</li>
              <li className="flex gap-4 text-studio-cream font-light text-sm"><span className="text-studio-gold">▹</span> How do you evaluate whether a RAG system's answers are actually grounded?</li>
              <li className="flex gap-4 text-studio-cream font-light text-sm"><span className="text-studio-gold">▹</span> How do you design tool interfaces so agents generalize beyond test cases?</li>
              <li className="flex gap-4 text-studio-cream font-light text-sm"><span className="text-studio-gold">▹</span> How do you catch hallucinations early and build scalable datasets?</li>
            </ul>
          </div>
          <p className="text-studio-cream font-light leading-relaxed border-t border-studio-gold/10 pt-6">
            I'm comfortable moving between Python notebooks and production code. I write FastAPI backends, containerize services with Docker, and design PostgreSQL schemas. I think in terms of: <em className="text-white font-medium">"Does this scale? Is this maintainable? Would a senior engineer trust this?"</em>
          </p>
        </div>

        <div className="animate-on-scroll lg:col-span-1 studio-card studio-card-hover interactive p-8 md:p-10 bg-studio-gold/5 flex flex-col gap-6 h-full">
          <h3 className="text-2xl font-bold font-display text-studio-gold">Where I'm Heading</h3>
          <p className="text-studio-cream font-light leading-relaxed text-sm mb-2">
            I'm actively seeking AI/ML internships where I can work on LLM applications, agent systems, and RAG pipelines that solve real user problems.
          </p>
          <div className="mt-auto">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">I want to join a team where I can:</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-studio-cream/90 font-light text-[13px] leading-snug"><span className="text-studio-champagne">▪</span> Learn from experienced engineers who ship at scale.</li>
              <li className="flex gap-3 text-studio-cream/90 font-light text-[13px] leading-snug"><span className="text-studio-champagne">▪</span> Ship features that users actually care about.</li>
              <li className="flex gap-3 text-studio-cream/90 font-light text-[13px] leading-snug"><span className="text-studio-champagne">▪</span> Own end-to-end problems from definition to monitoring.</li>
              <li className="flex gap-3 text-studio-cream/90 font-light text-[13px] leading-snug"><span className="text-studio-champagne">▪</span> Push the boundaries of what agentic AI can responsibly do.</li>
            </ul>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default About;
