
import React, { useState } from 'react';
import { Menu, X, Terminal, Shield } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', value: ViewState.HOME },
    { label: 'Projects', value: ViewState.PROJECTS },
    { label: 'About & Skills', value: ViewState.ABOUT },
    { label: 'Contact', value: ViewState.CONTACT },
  ];

  const handleNav = (view: ViewState) => {
    setView(view);
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-brand-teal/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav(ViewState.HOME)}>
            <div className="flex-shrink-0 text-brand-green">
              <Terminal size={32} strokeWidth={2} />
            </div>
            <div className="hidden md:block">
              <span className="ml-2 text-xl font-bold text-white tracking-wider">WIRON<span className="text-brand-green">.DEV</span></span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.value)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    currentView === link.value
                      ? 'text-brand-beige bg-brand-teal/20 border border-brand-teal/50'
                      : 'text-brand-tan hover:text-brand-beige hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              {/* Admin Button - subtle */}
              <button
                 onClick={() => handleNav(ViewState.ADMIN)}
                 className={`ml-4 p-2 rounded-full transition-colors ${currentView === ViewState.ADMIN ? 'text-brand-green bg-brand-teal/20' : 'text-slate-600 hover:text-brand-green'}`}
                 title="Admin Panel"
              >
                 <Shield size={16} />
              </button>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-tan hover:text-brand-beige hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-brand-teal/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.value)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentView === link.value
                    ? 'text-white bg-brand-teal'
                    : 'text-brand-tan hover:text-white hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
                onClick={() => handleNav(ViewState.ADMIN)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-500 hover:text-white"
              >
                Admin Panel
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
