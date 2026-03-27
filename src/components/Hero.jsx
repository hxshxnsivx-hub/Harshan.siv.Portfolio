import React from 'react';

const Hero = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex items-center z-10">
      <div className="max-w-3xl w-full">
        {/* Small intro label */}
        <p className="animate-on-scroll text-studio-gold text-[11px] uppercase tracking-[0.3em] font-medium mb-8">
          Artificial Intelligence & Machine Learning
        </p>

        <h1 className="animate-on-scroll text-6xl md:text-8xl font-bold font-display tracking-tight text-white mb-6 leading-[1.05]">
          HarshanSiva <span className="text-studio-gold italic font-display">S.N</span>
        </h1>
        
        <h2 className="animate-on-scroll text-xl md:text-2xl font-light text-studio-cream mb-8 font-body max-w-2xl">
          Building Agentic Assistants & Learning Platforms
        </h2>
        
        <p className="animate-on-scroll text-lg text-studio-muted leading-relaxed mb-12 font-light max-w-2xl">
          3rd year B.Tech student turning AI research into real products through hands-on projects in LLMs, RAG, cloud-native systems, and intelligent interfaces.
        </p>

        <div className="animate-on-scroll flex flex-col sm:flex-row gap-5">
          <button className="interactive btn-primary btn-primary-hover">
            View AI/ML Projects
          </button>
          <a
            href="/my_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-center interactive btn-secondary btn-secondary-hover"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
