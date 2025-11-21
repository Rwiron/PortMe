
import React, { useState, useEffect } from 'react';
import { account, login, logout, createDocument, deleteDocument, getDocuments, APPWRITE_CONFIG } from '../services/appwrite';
import { Project, Skill, Experience } from '../types';
import { PROJECTS as STATIC_PROJECTS, SKILLS as STATIC_SKILLS, EXPERIENCES as STATIC_EXPERIENCES } from '../constants';
import { Trash2, Plus, LogOut, LayoutDashboard, Code, Briefcase, Lock, Database, UploadCloud } from 'lucide-react';

const AdminPanel: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [activeTab, setActiveTab] = useState<'projects' | 'skills' | 'experience'>('projects');

  // Data State
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user, activeTab]);

  const checkSession = async () => {
    try {
      const userData = await account.get();
      setUser(userData);
    } catch (e) {
      setUser(null);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      await checkSession();
    } catch (error: any) {
      // Display the actual error message to help with debugging configuration
      alert(error.message || 'Login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
  };

  const fetchData = async () => {
    if (activeTab === 'projects') {
        const docs = await getDocuments(APPWRITE_CONFIG.COLLECTIONS.PROJECTS);
        // Map Appwrite docs to our type
        setProjects(docs.map((d: any) => ({ ...d, id: d.$id }))); 
    } else if (activeTab === 'skills') {
        const docs = await getDocuments(APPWRITE_CONFIG.COLLECTIONS.SKILLS);
        setSkills(docs.map((d: any) => ({ ...d })));
    } else if (activeTab === 'experience') {
        const docs = await getDocuments(APPWRITE_CONFIG.COLLECTIONS.EXPERIENCE);
        setExperiences(docs.map((d: any) => ({ ...d })));
    }
  };

  const handleDelete = async (collectionId: string, id: string) => {
    if(!confirm("Are you sure?")) return;
    await deleteDocument(collectionId, id);
    fetchData();
  };

  const handleMigration = async () => {
    if (!confirm("This will upload all hardcoded data from constants.ts to your Appwrite Database. This might create duplicates if data already exists. Continue?")) return;
    
    setMigrating(true);
    try {
        console.log("Starting migration...");
        
        // Migrate Projects
        for (const p of STATIC_PROJECTS) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { id, ...data } = p; // Remove legacy ID
            await createDocument(APPWRITE_CONFIG.COLLECTIONS.PROJECTS, data);
        }

        // Migrate Skills
        for (const s of STATIC_SKILLS) {
             await createDocument(APPWRITE_CONFIG.COLLECTIONS.SKILLS, s);
        }

        // Migrate Experience
        for (const e of STATIC_EXPERIENCES) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { $id, ...data } = e; // Ensure no ID conflicts
            await createDocument(APPWRITE_CONFIG.COLLECTIONS.EXPERIENCE, data);
        }

        alert("Migration Complete! Your database is now seeded.");
        fetchData();
    } catch (error) {
        console.error("Migration failed:", error);
        alert("Migration failed. Check the console for errors. Ensure you have created the Database and Collections in Appwrite Console first.");
    } finally {
        setMigrating(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <div className="w-full max-w-md bg-slate-900 border border-brand-teal/20 p-8 rounded-2xl shadow-2xl">
          <div className="text-center mb-8">
            <Lock className="w-12 h-12 text-brand-green mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white">Admin Access</h2>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-tan mb-2">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-teal outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-tan mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-teal outline-none"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Enter System'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Portfolio Control Center</h1>
            <p className="text-brand-tan/60 text-sm">Manage your content dynamically</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
                onClick={handleMigration} 
                disabled={migrating}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
            >
                {migrating ? <Database className="animate-pulse" size={16}/> : <UploadCloud size={16}/>}
                {migrating ? 'Migrating...' : 'Seed Database'}
            </button>

            <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 border border-red-900/30 px-4 py-2 rounded-lg hover:bg-red-900/10 transition-colors">
                <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8 border-b border-slate-800">
          <button 
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-6 py-3 rounded-t-lg transition-all ${activeTab === 'projects' ? 'bg-slate-900 text-brand-green border-t border-l border-r border-brand-teal/20 font-bold' : 'text-brand-tan hover:text-white hover:bg-slate-900/50'}`}
          >
            <LayoutDashboard size={18} /> Projects
          </button>
          <button 
            onClick={() => setActiveTab('skills')}
            className={`flex items-center gap-2 px-6 py-3 rounded-t-lg transition-all ${activeTab === 'skills' ? 'bg-slate-900 text-brand-green border-t border-l border-r border-brand-teal/20 font-bold' : 'text-brand-tan hover:text-white hover:bg-slate-900/50'}`}
          >
            <Code size={18} /> Skills
          </button>
          <button 
            onClick={() => setActiveTab('experience')}
            className={`flex items-center gap-2 px-6 py-3 rounded-t-lg transition-all ${activeTab === 'experience' ? 'bg-slate-900 text-brand-green border-t border-l border-r border-brand-teal/20 font-bold' : 'text-brand-tan hover:text-white hover:bg-slate-900/50'}`}
          >
            <Briefcase size={18} /> Experience
          </button>
        </div>

        <div className="bg-slate-900 border border-brand-teal/10 rounded-b-xl rounded-tr-xl p-6 min-h-[500px]">
            {activeTab === 'projects' && <ProjectManager projects={projects} refresh={fetchData} onDelete={(id) => handleDelete(APPWRITE_CONFIG.COLLECTIONS.PROJECTS, id)} />}
            {activeTab === 'skills' && <SkillManager skills={skills} refresh={fetchData} onDelete={(id) => handleDelete(APPWRITE_CONFIG.COLLECTIONS.SKILLS, id)} />}
            {activeTab === 'experience' && <ExperienceManager experiences={experiences} refresh={fetchData} onDelete={(id) => handleDelete(APPWRITE_CONFIG.COLLECTIONS.EXPERIENCE, id)} />}
        </div>
      </div>
    </div>
  );
};

// --- Sub Components for Forms ---

const ProjectManager = ({ projects, refresh, onDelete }: { projects: Project[], refresh: () => void, onDelete: (id: string) => void }) => {
    const [form, setForm] = useState<Partial<Project>>({ title: '', description: '', technologies: [], imageUrl: '', github: '', link: '' });
    const [techInput, setTechInput] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { ...form, technologies: form.technologies };
        await createDocument(APPWRITE_CONFIG.COLLECTIONS.PROJECTS, payload);
        setForm({ title: '', description: '', technologies: [], imageUrl: '', github: '', link: '' });
        refresh();
    };

    const addTech = () => {
        if(techInput) {
            setForm({ ...form, technologies: [...(form.technologies || []), techInput] });
            setTechInput('');
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="space-y-4 bg-slate-800 p-6 rounded-xl h-fit border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">Add New Project</h3>
                    <Plus className="text-brand-green" />
                </div>
                <input placeholder="Title" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
                <textarea placeholder="Description" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none h-24" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
                <input placeholder="Image URL (https://...)" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} required />
                
                <div className="space-y-2">
                    <label className="text-xs text-brand-tan uppercase font-bold tracking-wider">Technologies</label>
                    <div className="flex gap-2">
                        <input placeholder="Add Tech (e.g. React)" className="flex-1 bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-brand-teal focus:outline-none" value={techInput} onChange={e => setTechInput(e.target.value)} />
                        <button type="button" onClick={addTech} className="bg-brand-teal hover:bg-brand-teal/80 px-4 rounded text-white transition-colors"><Plus size={16}/></button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {form.technologies?.map(t => <span key={t} className="text-xs bg-slate-900 border border-slate-700 px-2 py-1 rounded text-brand-green">{t}</span>)}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <input placeholder="Github URL" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.github} onChange={e => setForm({...form, github: e.target.value})} />
                    <input placeholder="Live Link" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.link} onChange={e => setForm({...form, link: e.target.value})} />
                </div>
                <button type="submit" className="w-full bg-brand-green text-slate-950 font-bold py-3 rounded hover:bg-brand-green/90 transition-colors mt-4">Create Project</button>
            </form>

            <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
                {projects.map(p => (
                    <div key={p.$id || p.id} className="bg-slate-800/50 p-4 rounded-xl flex gap-4 border border-slate-700/50 hover:border-brand-teal/30 transition-colors group">
                        <div className="w-20 h-20 rounded-lg bg-slate-900 overflow-hidden flex-shrink-0">
                            <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-white text-lg">{p.title}</h4>
                                <button onClick={() => p.$id && onDelete(p.$id)} className="text-slate-600 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                            </div>
                            <p className="text-sm text-slate-400 line-clamp-2 mt-1">{p.description}</p>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {p.technologies.map((t, i) => <span key={i} className="text-[10px] bg-brand-teal/10 px-2 py-0.5 rounded text-brand-tan border border-brand-teal/10">{t}</span>)}
                            </div>
                        </div>
                    </div>
                ))}
                {projects.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                        <LayoutDashboard size={48} className="mb-4 opacity-20" />
                        <p>No projects found.</p>
                        <p className="text-sm">Use "Seed Database" to import defaults.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

const SkillManager = ({ skills, refresh, onDelete }: { skills: Skill[], refresh: () => void, onDelete: (id: string) => void }) => {
    const [form, setForm] = useState<Partial<Skill>>({ name: '', level: 50, category: 'Frontend' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createDocument(APPWRITE_CONFIG.COLLECTIONS.SKILLS, form);
        setForm({ name: '', level: 50, category: 'Frontend' });
        refresh();
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <form onSubmit={handleSubmit} className="space-y-4 bg-slate-800 p-6 rounded-xl h-fit border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">Add Skill</h3>
                    <Plus className="text-brand-green" />
                </div>
                <input placeholder="Name (e.g. Python)" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                
                <div className="bg-slate-900 p-3 rounded border border-slate-700">
                    <div className="flex justify-between mb-2">
                        <label className="text-sm text-brand-tan">Proficiency Level</label>
                        <span className="text-brand-green font-bold">{form.level}%</span>
                    </div>
                    <input type="range" min="0" max="100" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-green" value={form.level} onChange={e => setForm({...form, level: parseInt(e.target.value)})} />
                </div>

                <select className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.category} onChange={(e:any) => setForm({...form, category: e.target.value})}>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="Tools">Tools</option>
                </select>
                <button type="submit" className="w-full bg-brand-green text-slate-950 font-bold py-3 rounded hover:bg-brand-green/90 transition-colors mt-4">Add Skill</button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto content-start custom-scrollbar">
                {skills.map((s, idx) => (
                    <div key={s.$id || idx} className="bg-slate-800/50 p-4 rounded-lg flex justify-between items-center border border-slate-700/50 group hover:border-brand-teal/30 transition-colors">
                         <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="font-bold text-white">{s.name}</span>
                                <span className="text-[10px] bg-brand-teal/20 text-brand-teal px-1.5 py-0.5 rounded border border-brand-teal/20 uppercase tracking-wide">{s.category}</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-brand-green transition-all duration-500" style={{ width: `${s.level}%` }}></div>
                            </div>
                         </div>
                         <button onClick={() => s.$id && onDelete(s.$id)} className="ml-4 text-slate-600 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                    </div>
                ))}
                 {skills.length === 0 && (
                    <div className="col-span-2 flex flex-col items-center justify-center h-48 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                        <Code size={32} className="mb-3 opacity-20" />
                        <p>No skills found.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

const ExperienceManager = ({ experiences, refresh, onDelete }: { experiences: Experience[], refresh: () => void, onDelete: (id: string) => void }) => {
    const [form, setForm] = useState<Partial<Experience>>({ role: '', company: '', period: '', description: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createDocument(APPWRITE_CONFIG.COLLECTIONS.EXPERIENCE, form);
        setForm({ role: '', company: '', period: '', description: '' });
        refresh();
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="space-y-4 bg-slate-800 p-6 rounded-xl h-fit border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">Add Experience</h3>
                    <Plus className="text-brand-green" />
                </div>
                <input placeholder="Role" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.role} onChange={e => setForm({...form, role: e.target.value})} required />
                <input placeholder="Company" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.company} onChange={e => setForm({...form, company: e.target.value})} required />
                <input placeholder="Period (e.g. 2022 - Present)" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none" value={form.period} onChange={e => setForm({...form, period: e.target.value})} required />
                <textarea placeholder="Description" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-brand-teal focus:outline-none h-32" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
                <button type="submit" className="w-full bg-brand-green text-slate-950 font-bold py-3 rounded hover:bg-brand-green/90 transition-colors mt-4">Add Entry</button>
            </form>

            <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
                {experiences.map((e, idx) => (
                    <div key={e.$id || idx} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 relative group hover:border-brand-teal/30 transition-colors">
                        <button onClick={() => e.$id && onDelete(e.$id)} className="absolute top-4 right-4 text-slate-600 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                        <h4 className="font-bold text-white text-lg">{e.role}</h4>
                        <div className="flex items-center gap-2 text-brand-teal text-sm font-mono mt-1 mb-3">
                            <span>{e.company}</span>
                            <span>•</span>
                            <span>{e.period}</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{e.description}</p>
                    </div>
                ))}
                {experiences.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                        <Briefcase size={32} className="mb-3 opacity-20" />
                        <p>No experience records.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminPanel;
