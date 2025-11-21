
import React, { useEffect, useRef, useState } from 'react';
import { SKILLS as STATIC_SKILLS, EXPERIENCES as STATIC_EXPERIENCES } from '../constants';
import { getDocuments, APPWRITE_CONFIG } from '../services/appwrite';
import { Skill, Experience } from '../types';
import { Briefcase, Terminal, Cpu, Code2 } from 'lucide-react';

const CodeEditor = ({ skills }: { skills: Skill[] }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Generate snippets dynamically based on top skills
  const topSkills = skills.slice(0, 3).map(s => s.name);
  
  const snippets = [
    `const engineer = {
  name: "Wiron",
  role: "Senior Frontend Engineer",
  stack: ${JSON.stringify(topSkills)},
  passion: "Building the Future"
};`,
    `// Integrating Gemini AI
async function generateIntelligence() {
  const ai = new GoogleGenAI(API_KEY);
  const model = ai.getGenerativeModel({ 
    model: "gemini-2.5-flash" 
  });
  return await model.generateContent("Innovate");
}`,
    `# Python Backend Optimization
class SystemArchitecture(FastAPI):
    def __init__(self):
        self.services = ["Docker", "Redis"]
        self.uptime = 99.99
        
    async def scale_horizontally(self):
        return "Performance Optimized"`,
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % snippets.length;
      const fullText = snippets[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      if (isDeleting) {
        setTypingSpeed(30);
      } else {
        setTypingSpeed(50 + Math.random() * 50); // Randomize slightly for realism
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000); // Pause before deleting
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, snippets, typingSpeed]);

  return (
    <div className="w-full max-w-lg mx-auto font-mono text-sm bg-[#0f172a] rounded-xl overflow-hidden border border-brand-teal/20 shadow-2xl shadow-brand-teal/5 transform transition-transform hover:scale-[1.02] duration-300">
      {/* Window Header */}
      <div className="bg-[#1e293b] px-4 py-3 flex items-center justify-between border-b border-slate-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="text-slate-400 text-xs flex items-center gap-2">
          <Terminal size={12} />
          <span>wiron_dev.tsx</span>
        </div>
        <div className="w-10"></div> {/* Spacer for center alignment */}
      </div>

      {/* Code Area */}
      <div className="p-6 min-h-[320px] relative bg-[#020617]/95">
        {/* Line Numbers */}
        <div className="absolute left-4 top-6 bottom-6 w-6 text-slate-700 text-right select-none font-mono text-xs leading-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => (
            <div key={n}>{n}</div>
          ))}
        </div>
        
        {/* Text Content */}
        <div className="pl-8">
           <pre className="font-mono text-brand-green/90 whitespace-pre-wrap leading-6">
             {text}
             <span className="inline-block w-2 h-4 bg-brand-green align-middle animate-pulse ml-1"></span>
           </pre>
        </div>
        
        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,6px_100%] opacity-20"></div>
      </div>
      
      {/* Status Bar */}
      <div className="bg-[#1e293b] px-4 py-1.5 flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-800">
        <div className="flex gap-3">
           <span>UTF-8</span>
           <span>TypeScript</span>
        </div>
        <div className="flex items-center gap-1">
           <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>
           <span>Online</span>
        </div>
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [skills, setSkills] = useState<Skill[]>(STATIC_SKILLS);
  const [experiences, setExperiences] = useState<Experience[]>(STATIC_EXPERIENCES);
  
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      const loadData = async () => {
          try {
              const skillDocs = await getDocuments(APPWRITE_CONFIG.COLLECTIONS.SKILLS);
              const expDocs = await getDocuments(APPWRITE_CONFIG.COLLECTIONS.EXPERIENCE);

              if (skillDocs && skillDocs.length > 0) setSkills(skillDocs.map((s: any) => s));
              if (expDocs && expDocs.length > 0) setExperiences(expDocs.map((e: any) => e));
          } catch (e) {
              console.log("Using static data");
          }
      }
      loadData();
  }, []);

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

  return (
    <section ref={sectionRef} className={`py-24 bg-slate-950 transition-all duration-1000 transform ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Skills & Experience</h2>
            <div className="w-24 h-1 bg-brand-teal mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Code Editor Area (Replaces Chart) */}
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Code2 className="text-brand-green" /> Technical Proficiency
                  </h3>
                  <p className="text-brand-tan/60">My coding DNA and preferred stack.</p>
              </div>
              <CodeEditor skills={skills} />
              
              {/* Static Tags below editor for SEO/readability */}
              <div className="mt-8 flex flex-wrap gap-2">
                 {skills.map((s) => (
                     <div key={s.name} className="px-3 py-1.5 bg-slate-900/50 border border-brand-teal/20 rounded text-xs text-brand-tan/70 font-mono hover:text-brand-green hover:border-brand-teal/50 transition-colors">
                        {s.name}
                     </div>
                 ))}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className={`space-y-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
               <div className="mb-8">
                   <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                     <Briefcase className="text-brand-green" /> Professional Journey
                   </h3>
                   <p className="text-brand-tan/60">A track record of delivering excellence.</p>
               </div>

               <div className="relative border-l border-slate-800 ml-3 space-y-12 pb-4">
                  {experiences.map((exp, idx) => (
                    <div key={idx} className="relative pl-10 group">
                      {/* Dot */}
                      <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-600 group-hover:bg-brand-green group-hover:border-brand-green group-hover:scale-125 transition-all duration-300 shadow-[0_0_0_4px_rgba(15,23,42,1)]"></div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                         <h4 className="text-lg font-bold text-white group-hover:text-brand-green transition-colors">{exp.role}</h4>
                         <span className="text-xs font-mono text-brand-teal bg-brand-teal/10 px-2 py-1 rounded border border-brand-teal/20 mt-2 sm:mt-0 w-fit">{exp.period}</span>
                      </div>
                      
                      <div className="flex items-center text-brand-tan/70 text-sm mb-4 font-medium">
                        <Cpu size={14} className="mr-2 text-brand-teal" />
                        {exp.company}
                      </div>
                      
                      <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-slate-800/50 pl-4 group-hover:border-brand-teal/30 transition-colors">
                        {exp.description}
                      </p>
                    </div>
                  ))}
               </div>
            </div>

          </div>
       </div>
    </section>
  );
};

export default Skills;
