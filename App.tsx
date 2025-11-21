
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ChatAssistant from './components/ChatAssistant';
import AdminPanel from './components/AdminPanel';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  // Handle smooth scroll or view switching
  useEffect(() => {
    if (currentView === ViewState.ADMIN) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const element = document.getElementById(currentView);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentView]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-brand-teal/30 selection:text-brand-beige">
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      {currentView === ViewState.ADMIN ? (
        <AdminPanel />
      ) : (
        <>
            <main>
                <div id={ViewState.HOME}>
                <Hero setView={setCurrentView} />
                </div>
                
                <div id={ViewState.PROJECTS}>
                <Projects />
                </div>

                <div id={ViewState.ABOUT}>
                <Skills />
                </div>

                <div id={ViewState.CONTACT}>
                <Contact />
                </div>
            </main>

            <ChatAssistant />
        </>
      )}
    </div>
  );
};

export default App;
