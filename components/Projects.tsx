
import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS as STATIC_PROJECTS } from '../constants';
import { getDocuments, APPWRITE_CONFIG } from '../services/appwrite';
import { Project } from '../types';
import { ExternalLink, Github, Loader } from 'lucide-react';

const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [projects, setProjects] = useState<Project[]>(STATIC_PROJECTS);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchProjects = async () => {
        try {
            const docs = await getDocuments(APPWRITE_CONFIG.COLLECTIONS.PROJECTS);
            if (docs && docs.length > 0) {
                setProjects(docs.map((d: any) => ({ ...d, id: d.$id })));
            }
        } catch (error) {
            console.warn("Using static project data");
        } finally {
            setLoading(false);
        }
    };
    fetchProjects();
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
    <section ref={sectionRef} className={`py-20 bg-slate-900 transition-all duration-1000 transform ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-brand-teal mx-auto rounded-full"></div>
          <p className="mt-4 text-brand-tan/80 max-w-2xl mx-auto">
            A selection of work demonstrating expertise in full-stack development and AI integration.
          </p>
        </div>

        {loading ? (
            <div className="flex justify-center py-20">
                <Loader className="animate-spin text-brand-teal" size={48} />
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
                <div 
                    key={project.id} 
                    className="group relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 hover:border-brand-green/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-teal/10"
                    style={{ transitionDelay: `${index * 100}ms` }}
                >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-brand-teal/20 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-beige transition-colors">{project.title}</h3>
                    <p className="text-brand-tan/70 text-sm mb-4 line-clamp-3">{project.description}</p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 text-xs font-medium bg-slate-900 text-brand-green rounded-md border border-slate-800">
                        {tech}
                        </span>
                    ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                    <a href={project.github} className="flex items-center text-brand-tan/60 hover:text-white text-sm transition-colors gap-2">
                        <Github size={16} /> Code
                    </a>
                    <a href={project.link} className="flex items-center text-brand-teal hover:text-brand-green text-sm font-medium transition-colors gap-2">
                        Live Demo <ExternalLink size={16} />
                    </a>
                    </div>
                </div>
                </div>
            ))}
            </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
