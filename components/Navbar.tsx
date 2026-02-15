
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tighter text-white">
          Um6<span className="text-zinc-500">.</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wide">
          <a href="#about" className="text-zinc-400 hover:text-white transition-colors duration-200">About</a>
          <a href="#capabilities" className="text-zinc-400 hover:text-white transition-colors duration-200">Capabilities</a>
          <a href="#contact" className="text-zinc-400 hover:text-white transition-colors duration-200">Contact</a>
        </div>

        {/* Mobile menu could be added here, but following minimalist requirements */}
        <div className="md:hidden">
          <button className="text-zinc-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
