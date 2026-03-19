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

const CERTS = [
  { group: "AI/ML (GUVI)", text: "Core ML, Deep Learning, AI fundamentals, LLMs, Agentic AI, RAG." },
  { group: "Programming (GUVI)", text: "Python, Java, JavaScript, Data Structures & Algorithms." },
  { group: "Tools & Platforms (GUVI)", text: "GitHub, cloud basics, VS Code, developer productivity tools." }
];

const Timeline = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex items-center z-10">
      <div className="w-full flex flex-col lg:flex-row gap-16 items-start lg:items-center">
        <div className="animate-on-scroll min-w-[300px] md:min-w-[400px]">
          <h2 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">
            Experience
            <br/>
            <span className="text-studio-gold italic">&amp; Learning</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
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

          {/* GUVI Certs Node */}
          <div className="animate-on-scroll relative w-full md:col-span-2">
            <div className="studio-card p-8 md:p-10 relative z-10 border-studio-gold/50 shadow-gold">
              <h3 className="text-3xl font-bold font-display text-studio-gold mb-8">GUVI Certifications</h3>
              <div className="space-y-6">
                {CERTS.map((cert, idx) => (
                  <div key={idx} className="flex flex-col gap-1">
                    <div className="text-studio-champagne font-bold text-xs tracking-widest uppercase">
                      {cert.group}
                    </div>
                    <div className="text-studio-cream text-sm font-light">
                      {cert.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
