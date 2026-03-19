import React from 'react';

const SKILLS_DATA = [
  {
    title: "AI, ML & Deep Learning",
    tags: ["Python", "NumPy", "Pandas", "scikit-learn", "PyTorch", "TensorFlow", "Classical ML", "Model Evaluation", "Neural Networks"]
  },
  {
    title: "LLMs, RAG & Agentic AI",
    tags: ["OpenAI / Claude APIs", "Hugging Face", "LangChain", "LangGraph", "LlamaIndex", "Prompt Engineering", "RAG pipelines", "Vector DBs"]
  },
  {
    title: "NLP & Data Intelligence",
    tags: ["Text Classification", "Intent Detection", "NER", "Sentiment Analysis", "Semantic Search", "spaCy", "NLTK", "SQL", "ETL"]
  },
  {
    title: "Backend & Cloud",
    tags: ["FastAPI", "Node.js/Express", "REST API", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS (EC2/S3)", "CI/CD"]
  },
  {
    title: "Frontend & Foundations",
    tags: ["React / Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Three Fiber", "WebSockets", "Git", "Testing"]
  }
];

const Skills = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex items-center z-10">
      <div className="w-full flex flex-col lg:flex-row gap-16 items-start lg:items-center">
        <div className="animate-on-scroll min-w-[300px] md:min-w-[400px]">
          <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
            Tech Stack
            <br/>
            <span className="text-studio-gold italic">&amp; Skills</span>
          </h2>
          <p className="text-lg text-studio-muted max-w-sm">
            From AI agents to cloud-native apps, here's the stack I use to ship intelligent systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKILLS_DATA.map((category) => (
            <div
              key={category.title}
              className="animate-on-scroll studio-card studio-card-hover p-8 w-full flex flex-col justify-between group interactive"
            >
              <h3 className="text-xl font-display font-medium text-white mb-6 group-hover:text-studio-champagne transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.tags.map(tag => (
                  <span 
                    key={tag}
                    className="skill-pill skill-pill-hover interactive"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
