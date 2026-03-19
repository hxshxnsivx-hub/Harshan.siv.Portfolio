import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import Cursor from './components/Cursor';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CaseStudies from './components/CaseStudies';
import Timeline from './components/Timeline';
import About from './components/About';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollContainerRef = useRef(null);
  const sectionsWrapperRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth cinematic ease
      direction: 'vertical', // we scroll vertically on trackpad, translates to horizontal
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Hook GSAP ScrollTrigger to Lenis
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Vertical Staggered Animation for smooth 3D reveals
    let ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.slide-section');
      
      // Setup scroll progress bar
      gsap.to("#progress-bar", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5
        }
      });

      // Beautiful up-fade cascade for text within every section
      sections.forEach((section) => {
        const animElements = section.querySelectorAll('.animate-on-scroll');
        if (animElements.length > 0) {
          gsap.fromTo(animElements,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%", // Trigger when the section top reaches 80% down the screen
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });

    }, scrollContainerRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full bg-[#080808] text-studio-cream selection:bg-studio-gold/30 font-body overflow-x-hidden">
      {/* Global Noise Overlay for Texture */}
      <svg className="noise-overlay">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      <Cursor />
      <Navigation />

      {/* Vertical Scroll Container */}
      <main ref={scrollContainerRef} className="w-full flex flex-col">
        
        <div id="hero" className="slide-section w-full min-h-screen flex items-center justify-center relative py-20">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(201, 168, 76, 0.15), transparent 70%)' }} />
          <Hero />
        </div>

        <div id="skills" className="slide-section w-full min-h-screen flex items-center justify-center relative py-32 border-t border-studio-gold/10">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 10% 80%, rgba(201, 168, 76, 0.08), transparent 50%)' }} />
          <Skills />
        </div>

        <div id="projects" className="slide-section w-full min-h-screen flex items-center justify-center relative py-32 border-t border-studio-gold/10">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 90% 30%, rgba(201, 168, 76, 0.10), transparent 60%)' }} />
          <Projects />
        </div>

        <div id="case-studies" className="slide-section w-full min-h-screen flex items-center justify-center relative py-32 border-t border-studio-gold/10">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(201, 168, 76, 0.06), transparent 70%)' }} />
          <CaseStudies />
        </div>

        <div id="experience" className="slide-section w-full min-h-screen flex items-center justify-center relative py-32 border-t border-studio-gold/10">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 30% 60%, rgba(201, 168, 76, 0.12), transparent 50%)' }} />
          <Timeline />
        </div>

        <div id="about" className="slide-section w-full min-h-screen flex items-center justify-center relative py-32 border-t border-studio-gold/10">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 70% 40%, rgba(201, 168, 76, 0.08), transparent 60%)' }} />
          <About />
        </div>

        <div className="slide-section w-full min-h-screen flex items-center justify-center relative py-32 border-t border-studio-gold/10">
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 90%, rgba(201, 168, 76, 0.20), transparent 60%)' }} />
          <Footer />
        </div>
      </main>
      
      {/* Fixed Progress Bar on bottom */}
      <div className="fixed bottom-0 left-0 w-full h-[3px] bg-studio-gold/10 z-[5000]">
        <div className="h-full bg-studio-gold origin-left" style={{ width: '0%' }} id="progress-bar" />
      </div>
    </div>
  );
}

export default App;
