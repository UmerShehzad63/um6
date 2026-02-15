
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zinc-900/30 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-500 text-xs font-medium tracking-widest uppercase mb-8 animate-fade-in">
          Established 2026
        </div>
        
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.1] text-gradient">
          Smart software, <br className="hidden md:block" /> simplified.
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          A modern studio building smart, simple software. We translate complex needs into intuitive digital experiences.
        </p>
        
        <div className="flex items-center justify-center">
          <a 
            href="mailto:umershehzad.at1863@gmail.com" 
            className="group relative px-8 py-4 bg-zinc-900 border border-zinc-700 text-white font-medium rounded-lg hover:border-zinc-500 transition-all duration-300 flex items-center gap-2 overflow-hidden"
          >
            <span className="relative z-10">Let's Build Together</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-px h-12 bg-gradient-to-b from-zinc-700 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
