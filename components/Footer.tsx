
import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-zinc-900 bg-zinc-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-sm text-zinc-500 font-medium">
          © 2026 Um6 Studio. All rights reserved.
        </div>
        
        <div className="flex items-center space-x-8">
          <a href="#" className="text-zinc-500 hover:text-white transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-zinc-500 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a 
            href="https://www.linkedin.com/company/um6/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        <div className="text-sm text-zinc-500">
          Built with precision.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
