
import React, { useEffect, useState, useRef } from 'react';
import { PROFILE } from '../constants';
import { ArrowRight, Github, Linkedin, Twitter, User, Wifi, ShieldCheck } from 'lucide-react';
import { ViewState } from '../types';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Drag Physics State
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef({ x: 0, y: 0 });
  
  // Mouse Move for background parallax and card glare
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Drag Handling Logic
  useEffect(() => {
    const handleGlobalMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      
      // Add some resistance/damping
      setDragOffset({ x: dx, y: dy });
    };

    const handleGlobalUp = () => {
      if (isDragging) {
        setIsDragging(false);
        setDragOffset({ x: 0, y: 0 }); // Elastic snap back
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMove);
      window.addEventListener('mouseup', handleGlobalUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
      window.removeEventListener('mouseup', handleGlobalUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); 
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y };
  };

  // Calculate rotation and glare based on drag and mouse
  const rotation = dragOffset.x * 0.05;
  const glareX = 50 + (mousePosition.x * 2) + (dragOffset.x * -0.1);
  const glareY = 50 + (mousePosition.y * 2) + (dragOffset.y * -0.1);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-slate-950 select-none">
        {/* Background Elements */}
        <div 
            className="absolute top-0 left-0 w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse-slow transition-transform duration-100"
            style={{ transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` }}
        ></div>
        <div 
            className="absolute bottom-0 right-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 transition-transform duration-100"
            style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
        ></div>
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-brand-tan/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
            
            {/* Text Section */}
            <div className="text-center md:text-left md:w-1/2 space-y-8 pt-12 md:pt-0 z-30 pointer-events-none md:pointer-events-auto">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900/50 border border-brand-teal/30 text-brand-green text-sm font-medium mb-4 animate-fade-in opacity-0" style={{ animationDelay: '0.2s' }}>
                    <span className="w-2 h-2 bg-brand-green rounded-full mr-3 animate-pulse shadow-[0_0_10px_rgba(115,175,111,0.6)]"></span>
                    Available for new projects
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] animate-fade-in opacity-0" style={{ animationDelay: '0.4s' }}>
                    Building the 
                    <span className="block mt-2 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-brand-tan via-brand-beige to-brand-green bg-[length:200%_auto] animate-shimmer cursor-default hover:scale-[1.02] transition-transform duration-300 origin-left">
                        Future with Intelligence
                    </span>
                </h1>
                
                <p className="text-xl text-brand-tan/80 max-w-2xl mx-auto md:mx-0 animate-fade-in opacity-0" style={{ animationDelay: '0.6s' }}>
                    {PROFILE.tagline}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4 animate-fade-in opacity-0" style={{ animationDelay: '0.8s' }}>
                    <button 
                        onClick={() => setView(ViewState.PROJECTS)}
                        className="group px-8 py-4 rounded-xl bg-brand-teal hover:bg-brand-teal/90 text-white font-bold shadow-lg shadow-brand-teal/20 transition-all transform hover:scale-105 hover:shadow-brand-teal/40 flex items-center justify-center gap-2"
                    >
                        View Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                         onClick={() => setView(ViewState.CONTACT)}
                        className="px-8 py-4 rounded-xl bg-transparent hover:bg-slate-800 text-brand-beige font-bold border border-brand-tan/30 transition-all transform hover:scale-105 hover:border-brand-tan/60"
                    >
                        Contact Me
                    </button>
                </div>

                <div className="flex items-center justify-center md:justify-start gap-6 pt-6 text-brand-tan/60 animate-fade-in opacity-0" style={{ animationDelay: '1s' }}>
                    <a href={`https://${PROFILE.social.github}`} target="_blank" rel="noreferrer" className="hover:text-brand-green hover:scale-125 transition-all duration-300"><Github size={24} /></a>
                    <a href={`https://${PROFILE.social.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-brand-green hover:scale-125 transition-all duration-300"><Linkedin size={24} /></a>
                    <a href={`https://${PROFILE.social.twitter}`} target="_blank" rel="noreferrer" className="hover:text-brand-green hover:scale-125 transition-all duration-300"><Twitter size={24} /></a>
                </div>
            </div>

            {/* Hanging Badge Card Section */}
            <div className="md:w-1/2 flex justify-center relative h-[600px] pointer-events-none md:pointer-events-auto z-20 perspective-1000">
                {/* Swing Wrapper */}
                <div 
                    className={`origin-top flex flex-col items-center absolute top-[-60px] transition-all duration-500 ${isDragging ? '' : 'animate-swing'}`}
                    style={isDragging ? { transform: 'rotate(0deg)' } : {}}
                >
                     
                     {/* High-Fidelity Lanyard SVG */}
                     <svg className="w-[300px] h-[800px] absolute top-0 left-1/2 -translate-x-1/2 overflow-visible pointer-events-none" viewBox="0 0 300 800" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          {/* Realistic Fabric Gradient */}
                          <linearGradient id="fabricGradient" x1="0" y1="0" x2="1" y2="0">
                             <stop offset="0%" stopColor="#334155" />
                             <stop offset="30%" stopColor="#94a3b8" />
                             <stop offset="50%" stopColor="#f1f5f9" />
                             <stop offset="70%" stopColor="#94a3b8" />
                             <stop offset="100%" stopColor="#334155" />
                          </linearGradient>
                          <pattern id="fabricPattern" width="4" height="4" patternUnits="userSpaceOnUse">
                            <path d="M0 4L4 0M-2 2L2 -2M2 6L6 2" stroke="#000" strokeOpacity="0.1" strokeWidth="0.5"/>
                          </pattern>
                          <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
                             <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.4"/>
                          </filter>
                        </defs>
                        
                        {/* Left Strap */}
                        <path 
                            d={`M115 -20 C 115 80, ${146 + dragOffset.x * 0.4} ${100 + dragOffset.y * 0.4}, ${146 + dragOffset.x} ${125 + dragOffset.y}`} 
                            stroke="url(#fabricGradient)" strokeWidth="16" fill="none" style={{filter: 'url(#dropShadow)'}} strokeLinecap="round"
                        />
                        <path 
                            d={`M115 -20 C 115 80, ${146 + dragOffset.x * 0.4} ${100 + dragOffset.y * 0.4}, ${146 + dragOffset.x} ${125 + dragOffset.y}`} 
                            stroke="url(#fabricPattern)" strokeWidth="16" fill="none" strokeLinecap="round" opacity="0.5"
                        />
                         {/* Left Stitching */}
                         <path 
                            d={`M115 -20 C 115 80, ${146 + dragOffset.x * 0.4} ${100 + dragOffset.y * 0.4}, ${146 + dragOffset.x} ${125 + dragOffset.y}`} 
                            stroke="#cbd5e1" strokeWidth="1" fill="none" strokeDasharray="4 4" strokeLinecap="round" opacity="0.8"
                            transform="translate(-5, 0)"
                        />

                        {/* Right Strap */}
                        <path 
                            d={`M185 -20 C 185 80, ${154 + dragOffset.x * 0.4} ${100 + dragOffset.y * 0.4}, ${154 + dragOffset.x} ${125 + dragOffset.y}`} 
                            stroke="url(#fabricGradient)" strokeWidth="16" fill="none" style={{filter: 'url(#dropShadow)'}} strokeLinecap="round"
                        />
                        <path 
                            d={`M185 -20 C 185 80, ${154 + dragOffset.x * 0.4} ${100 + dragOffset.y * 0.4}, ${154 + dragOffset.x} ${125 + dragOffset.y}`} 
                            stroke="url(#fabricPattern)" strokeWidth="16" fill="none" strokeLinecap="round" opacity="0.5"
                        />
                        {/* Right Stitching */}
                        <path 
                            d={`M185 -20 C 185 80, ${154 + dragOffset.x * 0.4} ${100 + dragOffset.y * 0.4}, ${154 + dragOffset.x} ${125 + dragOffset.y}`} 
                            stroke="#cbd5e1" strokeWidth="1" fill="none" strokeDasharray="4 4" strokeLinecap="round" opacity="0.8"
                            transform="translate(5, 0)"
                        />
                        
                        {/* Metal Ring Connection */}
                        <g transform={`translate(${dragOffset.x}, ${dragOffset.y})`}>
                             <ellipse cx="150" cy="136" rx="8" ry="8" fill="black" opacity="0.3" filter="blur(2px)" />
                             <path d="M142 125 L158 125 L156 135 L144 135 Z" fill="#334155" />
                             <circle cx="150" cy="136" r="7" stroke="#cbd5e1" strokeWidth="2.5" fill="transparent" />
                        </g>
                     </svg>

                     {/* Interactive Card Group */}
                     <div 
                        className="absolute top-[125px] cursor-grab active:cursor-grabbing"
                        style={{
                            transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`,
                            transition: isDragging ? 'none' : 'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
                        }}
                        onMouseDown={handleMouseDown}
                     >
                        {/* Realistic Metal Clip */}
                        <div className="w-8 h-10 -mt-2 mx-auto z-10 relative flex flex-col items-center pointer-events-none">
                             <div className="w-6 h-4 bg-gradient-to-b from-slate-600 to-slate-400 rounded-t-md shadow-sm"></div>
                             <div className="w-8 h-8 bg-gradient-to-b from-[#e2e8f0] via-white to-[#cbd5e1] rounded-[2px] shadow-[0_2px_5px_rgba(0,0,0,0.3)] flex items-center justify-center border border-slate-400">
                                 <div className="w-5 h-4 bg-gradient-to-b from-slate-400 to-slate-200 shadow-inner rounded-[1px] border border-slate-500/30"></div>
                             </div>
                        </div>

                        {/* Photorealistic ID Card Body */}
                        <div className="relative -mt-1 group transition-transform duration-300 hover:scale-[1.005]">
                            
                            {/* Main Card Container */}
                            <div className="w-[320px] h-[510px] bg-[#f8fafc] rounded-2xl shadow-[0_15px_50px_-10px_rgba(0,0,0,0.5),0_0_15px_rgba(0,0,0,0.1)] overflow-hidden relative flex flex-col border border-white/60">
                                
                                {/* Realistic Plastic Texture Overlays */}
                                <div className="absolute inset-0 opacity-20 pointer-events-none z-0 mix-blend-multiply" 
                                     style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
                                ></div>
                                
                                {/* Dynamic Glare/Reflection */}
                                <div 
                                    className="absolute -inset-full w-[300%] h-[300%] pointer-events-none z-50 mix-blend-soft-light opacity-60"
                                    style={{
                                        background: 'radial-gradient(circle at center, rgba(255,255,255,0.8) 0%, transparent 50%)',
                                        transform: `translate(${glareX - 150}px, ${glareY - 150}px)`,
                                        transition: isDragging ? 'none' : 'transform 0.2s'
                                    }}
                                ></div>
                                <div 
                                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none z-50"
                                    style={{ opacity: 0.3 + (mousePosition.x * 0.01) }}
                                ></div>

                                {/* Card Slot Punch */}
                                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-14 h-1.5 bg-[#1e293b] rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,1)] z-20 border border-white/10"></div>

                                {/* HEADER */}
                                <div className="h-32 bg-[#0f172a] relative overflow-hidden shrink-0 z-10 border-b border-slate-800">
                                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]"></div>
                                    <div className="absolute top-0 right-0 w-48 h-48 bg-brand-teal rounded-full blur-[50px] opacity-20 -translate-y-1/2 translate-x-1/4"></div>
                                    
                                    <div className="absolute top-6 left-6 flex items-center gap-3">
                                        {/* Logo Icon */}
                                        <div className="w-9 h-9 border border-brand-teal/30 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center shadow-lg">
                                            <ShieldCheck size={18} className="text-brand-green" />
                                        </div>
                                        <div className="flex flex-col">
                                            <h3 className="text-white font-bold tracking-[0.2em] text-sm leading-none">WIRON SYS.</h3>
                                            <span className="text-[8px] text-brand-teal/80 uppercase tracking-widest mt-1">Engineering Division</span>
                                        </div>
                                    </div>
                                    
                                    <div className="absolute bottom-2 right-4 flex items-center gap-1.5">
                                        <div className="flex gap-0.5">
                                            <div className="w-0.5 h-1.5 bg-brand-green/40"></div>
                                            <div className="w-0.5 h-2.5 bg-brand-green/60"></div>
                                            <div className="w-0.5 h-3.5 bg-brand-green"></div>
                                        </div>
                                        <span className="text-[8px] font-mono tracking-widest text-slate-400">SECURE</span>
                                    </div>
                                </div>

                                {/* BODY CONTENT */}
                                <div className="flex-1 flex flex-col items-center pt-8 pb-4 px-6 relative z-10">
                                    
                                    {/* Embedded Photo */}
                                    <div className="relative w-32 h-32 mb-5 p-1 bg-white rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                                        <div className="w-full h-full bg-slate-200 rounded overflow-hidden relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] group-hover:shadow-[inset_0_4px_8px_rgba(0,0,0,0.2)] transition-shadow">
                                            <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                                                <User size={48} />
                                            </div>
                                            <img 
                                                src="https://picsum.photos/400/400?random=1" 
                                                alt="Profile" 
                                                className="w-full h-full object-cover grayscale contrast-[1.15] brightness-[0.95] relative z-10"
                                            />
                                            {/* Security Pattern Overlay on Photo */}
                                            <div className="absolute inset-0 opacity-20 z-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] mix-blend-overlay"></div>
                                            {/* Photo Gloss */}
                                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent z-30 pointer-events-none mix-blend-screen"></div>
                                        </div>
                                        
                                        {/* Holographic Seal */}
                                        <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full flex items-center justify-center z-40 shadow-md bg-gradient-to-br from-[#fcd34d] via-[#f59e0b] to-[#d97706] border border-white/40">
                                            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.5),transparent)] animate-spin-slow opacity-50"></div>
                                            <div className="w-9 h-9 rounded-full border border-yellow-600/30 flex items-center justify-center">
                                                <span className="text-[6px] font-black text-yellow-900 tracking-widest rotate-[-12deg]">OFFICIAL</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-center space-y-1 mb-6 w-full">
                                        <h2 className="text-3xl font-black text-slate-800 tracking-tighter uppercase scale-y-110 drop-shadow-sm">{PROFILE.name}</h2>
                                        <div className="w-full h-px bg-slate-200 my-2"></div>
                                        <p className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Senior Full Stack Engineer</p>
                                    </div>

                                    {/* Data Grid */}
                                    <div className="w-full grid grid-cols-2 gap-y-3 gap-x-2 text-[9px] font-mono border-t border-slate-200 pt-4 text-slate-600">
                                        <div>
                                            <span className="block text-slate-400 text-[8px] mb-0.5 uppercase">Identity No.</span>
                                            <span className="block text-slate-900 font-bold text-xs tracking-wider">8942-XJ-09</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-slate-400 text-[8px] mb-0.5 uppercase">Clearance</span>
                                            <span className="block text-brand-teal font-bold text-xs bg-brand-teal/10 inline-block px-1 rounded">LVL-5</span>
                                        </div>
                                        <div>
                                            <span className="block text-slate-400 text-[8px] mb-0.5 uppercase">Issued</span>
                                            <span className="block font-semibold">22 OCT 2022</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-slate-400 text-[8px] mb-0.5 uppercase">Expires</span>
                                            <span className="block font-semibold text-red-800/70">22 OCT 2026</span>
                                        </div>
                                    </div>

                                    {/* Realistic Chip */}
                                    <div className="absolute top-[265px] left-6 w-10 h-8 rounded bg-gradient-to-br from-[#fceeb5] via-[#e2c988] to-[#bfa25f] shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),0_1px_2px_rgba(0,0,0,0.2)] border border-[#a1884e]/40 overflow-hidden">
                                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNCIgaGVpZ2h0PSI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0wIDBoNHY0SDB6IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')]"></div>
                                        <div className="absolute top-0 left-1/3 bottom-0 w-[1px] bg-[#8c7335]/50"></div>
                                        <div className="absolute top-0 right-1/3 bottom-0 w-[1px] bg-[#8c7335]/50"></div>
                                        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-[#8c7335]/50"></div>
                                        <div className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-[#8c7335]/50"></div>
                                        {/* Metallic shine on chip */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none"></div>
                                    </div>
                                </div>

                                {/* Bottom Barcode */}
                                <div className="h-14 bg-white border-t border-slate-200 flex items-center justify-center relative z-10 overflow-hidden">
                                    <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:4px_4px] opacity-50"></div>
                                    {/* Fake Barcode */}
                                    <div className="w-[80%] h-8 bg-[repeating-linear-gradient(90deg,#1e293b,#1e293b_2px,transparent_2px,transparent_4px,#1e293b_5px,#1e293b_8px,transparent_8px,transparent_9px)] mix-blend-multiply opacity-90"></div>
                                </div>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Hero;
