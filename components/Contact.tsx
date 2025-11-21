
import React, { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Send, ArrowLeft, User, MessageSquare, CheckCircle } from 'lucide-react';
import { PROFILE } from '../constants';

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const sectionRef = useRef<HTMLDivElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFormStatus('success');
    setFormData({ name: '', email: '', message: '' });
    
    // Reset after showing success
    setTimeout(() => {
        setIsFlipped(false);
        setFormStatus('idle');
    }, 2000);
  };

  return (
    <section ref={sectionRef} className={`py-20 bg-slate-900 relative overflow-hidden transition-all duration-1000 transform ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
       {/* Decorative blob */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-brand-teal/5 blur-[120px] pointer-events-none"></div>

       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 perspective-1000 h-[450px]">
          
          {/* Card Container with 3D Transform */}
          <div className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
             
             {/* FRONT FACE: Information */}
             <div className="absolute inset-0 backface-hidden bg-slate-800/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-slate-700 flex flex-col items-center justify-center text-center shadow-2xl">
                 <h2 className="text-3xl font-bold text-white mb-6">Let's Work Together</h2>
                 <p className="text-brand-tan/80 mb-8 max-w-lg mx-auto">
                   Interested in building an AI-powered application or upgrading your existing stack? I'm currently available for freelance projects and consulting.
                 </p>
                 
                 <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-10">
                    <div className="flex items-center gap-3 text-brand-beige">
                       <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-brand-green">
                         <Mail size={20} />
                       </div>
                       {PROFILE.email}
                    </div>
                    <div className="flex items-center gap-3 text-brand-beige">
                       <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-brand-green">
                         <MapPin size={20} />
                       </div>
                       {PROFILE.location}
                    </div>
                 </div>

                 <button 
                   onClick={() => setIsFlipped(true)}
                   className="inline-flex items-center px-8 py-4 rounded-full bg-brand-beige text-slate-900 font-bold hover:bg-brand-tan transition-colors shadow-lg shadow-brand-beige/10 transform hover:scale-105 duration-200"
                 >
                   Say Hello
                 </button>
             </div>

             {/* BACK FACE: Form */}
             <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 p-8 rounded-3xl border border-brand-teal/30 flex flex-col shadow-2xl overflow-hidden">
                {formStatus === 'success' ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
                        <div className="w-16 h-16 bg-brand-green/20 rounded-full flex items-center justify-center text-brand-green mb-4">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                        <p className="text-brand-tan/70">I'll get back to you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex-1 flex flex-col h-full">
                        <div className="flex items-center justify-between mb-6">
                            <button type="button" onClick={() => setIsFlipped(false)} className="flex items-center gap-2 text-brand-tan hover:text-white transition-colors text-sm">
                                <ArrowLeft size={16} /> Back
                            </button>
                            <h3 className="text-xl font-bold text-white">Send a Message</h3>
                        </div>

                        <div className="space-y-4 flex-1">
                            <div className="relative">
                                <User className="absolute top-3 left-3 text-slate-500" size={18} />
                                <input 
                                    type="text" 
                                    placeholder="Your Name" 
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-all"
                                />
                            </div>
                            <div className="relative">
                                <Mail className="absolute top-3 left-3 text-slate-500" size={18} />
                                <input 
                                    type="email" 
                                    placeholder="Your Email" 
                                    required
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-all"
                                />
                            </div>
                            <div className="relative flex-1 h-full">
                                <MessageSquare className="absolute top-3 left-3 text-slate-500" size={18} />
                                <textarea 
                                    placeholder="How can I help you?" 
                                    required
                                    value={formData.message}
                                    onChange={e => setFormData({...formData, message: e.target.value})}
                                    className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none resize-none transition-all"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit"
                            disabled={formStatus === 'sending'}
                            className="mt-4 w-full bg-brand-teal hover:bg-brand-teal/90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {formStatus === 'sending' ? 'Sending...' : <>Send Message <Send size={18} /></>}
                        </button>
                    </form>
                )}
             </div>
             
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-slate-600 text-sm">
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
          </div>
       </div>
    </section>
  );
};

export default Contact;
