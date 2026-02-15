
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500 font-bold">The Vision</h2>
            <p className="text-3xl md:text-4xl font-semibold tracking-tight leading-snug">
              We believe that the most powerful solutions are often the simplest ones.
            </p>
          </div>
          <div className="text-zinc-400 text-lg space-y-8 leading-relaxed font-light">
            <p>
              Um6 was founded on the principle of reduction. In an era of digital clutter, we focus on what matters: performance, usability, and intent.
            </p>
            <p>
              Based in the digital ether, our studio brings together thinkers and builders dedicated to the craft of software engineering. Every pixel serves a purpose; every line of code solves a problem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
