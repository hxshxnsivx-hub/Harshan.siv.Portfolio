import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const NAV_LINKS = ['About', 'Experience', 'Skills', 'Projects', 'Case-Studies'];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 nav-glass' : 'py-8 bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold font-display text-white tracking-widest">
          HS<span className="text-studio-gold">.</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a 
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[11px] uppercase tracking-[0.2em] font-medium text-studio-gold hover:text-white transition-colors relative group interactive"
            >
              {link}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-studio-gold transition-all duration-300 ease-out group-hover:w-full origin-left"></span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <a 
          href="/my_resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-center interactive px-6 py-2.5 text-[11px] uppercase tracking-[0.1em] font-bold text-studio-black bg-studio-gold rounded-md hover:bg-studio-champagne hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:scale-105 transition-all duration-300"
        >
          Download Resume
        </a>

      </div>
    </motion.nav>
  );
};

export default Navigation;
