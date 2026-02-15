
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-white selection:text-zinc-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
