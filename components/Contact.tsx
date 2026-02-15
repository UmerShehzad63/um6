
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-10">
          Have a project in mind?
        </h2>
        <p className="text-zinc-400 text-lg mb-12 max-w-xl mx-auto font-light">
          We're always looking for ambitious founders and teams to partner with. Let's start a conversation.
        </p>
        <a 
          href="mailto:umershehzad.at1863@gmail.com" 
          className="group inline-flex items-center gap-3 text-xl md:text-3xl font-medium text-white hover:text-zinc-400 transition-colors break-all"
        >
          umershehzad.at1863@gmail.com
          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform shrink-0" />
        </a>
      </div>
    </section>
  );
};

export default Contact;
