
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Showcase from './components/Showcase';
import AdSamples from './components/AdSamples';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import CampaignsPage from './components/CampaignsPage';
import ResultsPage from './components/ResultsPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'campaigns' | 'results'>('home');

  // Smooth scroll to top when changing pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const navigateTo = (page: 'home' | 'campaigns' | 'results') => {
    setCurrentPage(page);
  };

  return (
    <div className="relative overflow-x-hidden bg-slate-50">
      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      
      <main>
        {currentPage === 'home' && (
          <>
            <Hero />
            <Services />
            <Showcase />
            <AdSamples />
            <Stats />
            <Portfolio />
            <Pricing />
            <Testimonials />
            <Contact />
          </>
        )}
        {currentPage === 'campaigns' && <CampaignsPage />}
        {currentPage === 'results' && <ResultsPage />}
      </main>

      <Footer />
      <AIConsultant />
    </div>
  );
};

export default App;
