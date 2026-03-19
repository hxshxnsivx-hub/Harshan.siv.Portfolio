import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const PROJECTS = [
  {
    id: "bharat-learn",
    title: "Bharat Learn",
    tagline: "Adaptive learning roadmap assistant for personalized study paths.",
    tags: ["LLMs", "LangGraph", "RAG", "Next.js", "FastAPI", "AWS"],
  },
  {
    id: "ai-assistant",
    title: "Enhanced AI Personalised Assistant",
    tagline: "Agentic AI assistant with context-aware workflows and multi-step reasoning.",
    tags: ["LangChain", "AI Agents", "Python", "React", "PostgreSQL"],
  },
  {
    id: "conversational-ai",
    title: "Conversational AI System",
    tagline: "End-to-end NLP-powered conversational interface for intelligent Q&A.",
    tags: ["NLP", "LLMs", "Intent Recognition", "Node.js", "Docker"],
  }
];

const Projects = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex items-center z-10">
      <div className="w-full flex flex-col xl:flex-row gap-16 items-start xl:items-center">
        <div className="animate-on-scroll min-w-[300px] md:min-w-[400px]">
          <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
            Featured
            <br/>
            <span className="text-studio-gold italic">Projects</span>
          </h2>
          <p className="text-lg text-studio-muted max-w-sm">
            AI-powered platforms and assistants I've built from concept to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="animate-on-scroll studio-card studio-card-hover p-8 w-full flex flex-col justify-between interactive"
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-studio-champagne transition-colors">
                  {project.title}
                </h3>
                <p className="text-studio-cream mb-8 font-light">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-semibold text-studio-black bg-studio-gold/80 rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-10 flex items-center justify-between">
                <a href={`#case-study-${project.id}`} className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-studio-gold hover:text-studio-champagne transition-colors group/btn uppercase">
                  View Case Study
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-2 transition-transform" />
                </a>
                <ExternalLink className="w-5 h-5 text-studio-muted hover:text-studio-gold transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
