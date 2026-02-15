
import React from 'react';
import { Smartphone, Sparkles, Layout } from 'lucide-react';

const CapabilityCard: React.FC<{ 
  title: string; 
  description: string; 
  icon: React.ReactNode 
}> = ({ title, description, icon }) => (
  <div className="group p-8 md:p-12 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl hover:border-zinc-700 transition-all duration-500 hover:-translate-y-1">
    <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-zinc-950 transition-colors duration-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-4 tracking-tight">{title}</h3>
    <p className="text-zinc-400 leading-relaxed font-light">{description}</p>
  </div>
);

const Capabilities: React.FC = () => {
  return (
    <section id="capabilities" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500 font-bold mb-6">Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter">Engineered for Excellence.</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CapabilityCard 
            title="Everyday Apps" 
            description="We build tools that people actually use. Intuitive interfaces that reduce friction and enhance daily productivity through obsessive attention to UX."
            icon={<Smartphone className="w-6 h-6" />}
          />
          <CapabilityCard 
            title="AI Integration" 
            description="Seamlessly weaving intelligent automation into standard workflows. We turn AI from a buzzword into a tangible competitive advantage for your business."
            icon={<Sparkles className="w-6 h-6" />}
          />
          <CapabilityCard 
            title="Premium Web Dev" 
            description="Robust, scalable, and high-end web platforms built with modern stacks. Performance-first architecture designed to grow with your ambition."
            icon={<Layout className="w-6 h-6" />}
          />
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
