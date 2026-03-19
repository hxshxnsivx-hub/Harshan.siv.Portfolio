import React from 'react';
import { Code2, BrainCircuit, CloudCog, Smartphone } from 'lucide-react';

const About = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex items-center z-10">
      <div className="w-full flex flex-col lg:flex-row gap-16 items-start lg:items-center">
        <div className="animate-on-scroll min-w-[300px] md:min-w-[400px]">
          <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
            About
            <br/>
            <span className="text-studio-gold italic">Me</span>
          </h2>
          <p className="text-lg text-studio-muted max-w-sm">
            Building intelligent systems that make a difference.
          </p>
        </div>

        <div className="animate-on-scroll studio-card p-8 md:p-12 lg:p-16 w-full max-w-4xl">
          <div className="prose prose-invert prose-lg prose-slate max-w-none space-y-8 font-light text-studio-cream">
            <p className="leading-relaxed">
              I'm <strong className="text-studio-gold font-bold uppercase tracking-wider text-sm">HarshanSiva S.N</strong>, a 3rd year B.Tech Artificial Intelligence and Machine Learning student at Karunya Institute of Technology and Sciences in Coimbatore. I got into AI after seeing how intelligent assistants and recommendation systems could change how students in India learn, work, and plan their careers.
            </p>
            <p className="leading-relaxed">
              Over the past few semesters, I've completed four certified internships with Corizo across machine learning, cloud computing, Android app development, and artificial intelligence, along with multiple GUVI certifications. What excites me most is turning ideas into working systems—like <span className="text-white font-medium">Bharat Learn</span>, an adaptive learning platform, and enhanced AI personal assistants that use multi-agent workflows.
            </p>
            <p className="leading-relaxed">
              Right now, I'm deep into agentic AI, multi-agent orchestration with LangGraph and LangChain, RAG-based knowledge systems, and offline-first AI architectures for low-resource environments.
            </p>
            <p className="text-white font-medium">
              I'm actively looking for AI/ML internships where I can contribute to real products, work with experienced teams, and keep learning at the edge of LLMs, agents, and intelligent applications.
            </p>
          </div>

          {/* Subtle decor icons */}
          <div className="animate-on-scroll mt-16 pt-8 border-t border-studio-gold/15 flex items-center gap-8 text-studio-gold/40">
            <BrainCircuit strokeWidth={1} className="w-8 h-8 hover:text-studio-gold transition-colors interactive" />
            <CloudCog strokeWidth={1} className="w-8 h-8 hover:text-studio-gold transition-colors interactive" />
            <Code2 strokeWidth={1} className="w-8 h-8 hover:text-studio-gold transition-colors interactive" />
            <Smartphone strokeWidth={1} className="w-8 h-8 hover:text-studio-gold transition-colors interactive" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
