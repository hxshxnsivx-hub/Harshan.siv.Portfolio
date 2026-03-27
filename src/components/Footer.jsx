import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-16 flex items-center justify-center z-10">
      <div className="flex flex-col items-center text-center max-w-2xl">
        <h2 className="animate-on-scroll text-5xl md:text-7xl font-bold font-display text-white mb-8">
          Let's Build Something
          <br/>
          <span className="text-studio-gold italic">Intelligent</span> Together
        </h2>
        <p className="animate-on-scroll text-xl text-studio-muted mb-16 font-light">
          I'm open to AI/ML internships, research collaborations, and early-stage product work.
        </p>

        <div className="animate-on-scroll">
          <a
            href="/my_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-center interactive btn-primary btn-primary-hover mb-20 text-lg px-12 py-5"
          >
            Download Resume
          </a>
        </div>

        <div className="animate-on-scroll studio-card py-6 px-12 rounded-full flex items-center justify-center gap-12 w-full max-w-md">
          <a 
            href="mailto:harshannn.siv.1@gmail.com"
            className="text-studio-muted hover:text-studio-gold hover:scale-110 transition-all interactive"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>
          <a 
            href="https://www.linkedin.com/in/harshan-siva-94a2993a6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-studio-muted hover:text-studio-gold hover:scale-110 transition-all interactive"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a 
            href="https://github.com/hxshxnsivx-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="text-studio-muted hover:text-studio-gold hover:scale-110 transition-all interactive"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>

        <div className="animate-on-scroll mt-20 text-xs text-studio-muted font-mono tracking-widest uppercase">
          &copy; {new Date().getFullYear()} HarshanSiva S.N. // Studio Black & Gold
        </div>
      </div>
    </div>
  );
};

export default Footer;
