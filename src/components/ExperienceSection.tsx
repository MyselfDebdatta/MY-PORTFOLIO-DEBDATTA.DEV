import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Briefcase, MapPin, Calendar, Code2, Sparkles, FolderLock, ChevronRight, LayoutGrid, Image as ImageIcon, ChevronLeft, FileText, Award, X, ExternalLink, Terminal } from 'lucide-react';

const experiences = [
  {
    id: 1,
    title: 'Software Engineer Intern (SWE)',
    company: 'IOCL (Indian Oil Corporation Limited), Haldia Refinery',
    location: 'Haldia, India',
    date: 'June 15, 2026 - July 13, 2026',
    status: 'Completed',
    description: [
      'Engineered Argus Bid AI, a production-grade deterministic AI-driven tender auditing and compliance platform from scratch.',
      'Developed a 100% deterministic rule engine eliminating hallucinations in procurement evaluation, with explainable audit trails (XAI).',
      'Designed a Dual-Model Hybrid RAG engine leveraging Ollama for local secure processing and Groq API for rapid cloud execution.',
      'Built a custom client-side PDF.js rendering engine to natively render multi-megabyte PDFs in the browser for secure document inspection.'
    ],
    skills: [
      { name: 'Python', value: 95 },
      { name: 'Streamlit', value: 85 },
      { name: 'Ollama', value: 75 },
      { name: 'Groq', value: 80 },
      { name: 'LangChain', value: 70 },
      { name: 'ChromaDB', value: 65 }
    ],
    link: 'https://github.com/MyselfDebdatta/Argus-Bid-AI-Tender-Audit-Compliance-SWE-Internship-IOCL-Haldia-2026',
    documents: [
      { title: 'Offer Letter', type: 'offer', url: '/journey/iocl/iocl_internship_offer_letter.pdf' },
      { title: 'Completion Certificate', type: 'certificate', url: '/journey/iocl/iocl_internship_completion_certificate.pdf' }
    ],
    gallery: [
      '/journey/iocl/1.jpeg',
      '/journey/iocl/2.jpeg',
      '/journey/iocl/3.jpeg',
      '/journey/iocl/4.jpeg',
      '/journey/iocl/5.jpeg',
      '/journey/iocl/6.jpeg',
      '/journey/iocl/7.jpeg',
      '/journey/iocl/8.jpeg',
      '/journey/iocl/9.jpeg',
      '/journey/iocl/10.jpeg',
      '/journey/iocl/11.jpeg',
      '/journey/iocl/12.jpeg'
    ]
  },
  {
    id: 2,
    title: 'Machine Learning Intern',
    company: 'FlyRank.ai',
    location: 'Remote',
    date: 'July 1, 2026 - Nov 18, 2026',
    status: 'Completed',
    description: [
      'Engineered an Applied Search Intelligence pipeline to analyze Google Search Ranking & Discoverability using ~79M rows of anonymized data.',
      'Trained and evaluated Logistic Regression, Decision Tree, and Random Forest models to outperform baseline hand-rules for page review recommendations.',
      'Developed an end-to-end ML workflow from data cleaning and feature vectorization to automated Markdown and PDF report generation.',
      'Utilized DuckDB for efficient data warehousing and Google Colab for rapid model prototyping and evaluation.'
    ],
    skills: [
      { name: 'Python', value: 95 },
      { name: 'Scikit-Learn', value: 88 },
      { name: 'DuckDB', value: 75 },
      { name: 'Pandas', value: 90 },
      { name: 'Colab', value: 80 }
    ],
    link: 'https://github.com/MyselfDebdatta/FlyRank-ML-INTERNSHIP-STARTER',
    documents: [
      { title: 'Gmail Confirmation', type: 'offer', url: '/journey/flyrank/flyrank_gmail_confirmation.pdf' },
      { title: 'Offer Letter 1', type: 'offer', url: '/journey/flyrank/flyrank_offer_letter_1.pdf' },
      { title: 'Offer Letter 2', type: 'offer', url: '/journey/flyrank/flyrank_offer_letter_2.pdf' },
      { title: 'Engagement Letter', type: 'offer', url: '/journey/flyrank/flyrank_engagement_letter.pdf' },
      { title: 'Completion Certificate', type: 'certificate', url: 'ongoing' }
    ],
    gallery: [
      '/journey/flyrank/gallery_1.jpg',
      '/journey/flyrank/gallery_2.png',
      '/journey/flyrank/gallery_3.png',
      '/journey/flyrank/gallery_4.png',
      '/journey/flyrank/gallery_5.png',
    ]
  }
];

// Document Modal Component
const DocumentModal = ({ url, title, onClose }: { url: string, title: string, onClose: () => void }) => {
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // Prevent body scroll and allow Escape to close the viewer.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-full max-w-5xl h-[85vh] bg-card border border-border/50 rounded-2xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/30 bg-background/80 backdrop-blur shrink-0">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-primary" />
            <span className="text-sm font-mono text-foreground uppercase tracking-widest">{title}</span>
          </div>
          <button onClick={onClose} aria-label="Close document" className="p-2 rounded-lg hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors">
            <X size={20} />
          </button>
        </div>
        
        {/* PDF Viewer or Pending Message */}
        <div className="flex-1 w-full bg-black/40 p-2 md:p-4 flex items-center justify-center">
          {url === 'ongoing' ? (
            <div className="flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                <FolderLock size={40} className="text-accent" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Certificate Pending</h3>
              <p className="text-muted-foreground font-heading text-sm leading-relaxed">
                This engagement is complete. The official completion certificate is pending issuance and will be unlocked here once it is available.
              </p>
            </div>
          ) : (
            <iframe 
              src={url.includes('#') ? `${url}&toolbar=0&navpanes=0&scrollbar=0` : `${url}#toolbar=0&navpanes=0&scrollbar=0`}
              className="w-full h-full rounded-xl bg-white shadow-inner"
              title="Official Document"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ExperienceSection = () => {
  const [activeId, setActiveId] = useState<number>(experiences[0].id);
  const [isHackerMode, setIsHackerMode] = useState<boolean>(false);
  const [skillView, setSkillView] = useState<'badges' | 'radar'>('badges');
  const [selectedDoc, setSelectedDoc] = useState<{url: string, title: string} | null>(null);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const activeExp = experiences.find(e => e.id === activeId) || experiences[0];

  useEffect(() => {
    if (galleryPaused || prefersReduced) return;
    const interval = setInterval(() => {
      if (document.hidden || !scrollRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
      }
    }, 3500);
    return () => clearInterval(interval);
  }, [activeId, galleryPaused, prefersReduced]);

  const scrollPrev = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
  };

  return (
    <>
      <section id="experience" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          
          {/* Section Header & Controls */}
          <div className="mb-16 md:mb-20 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <span className="neon-button !px-5 !py-1.5 text-xs flex items-center justify-center md:justify-start gap-2 w-fit mx-auto md:mx-0 mb-3">
                <span className="text-primary"><LayoutGrid size={14} /></span> COMMAND CENTER
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Experience <span className="neon-text">Logs.</span>
              </h2>
              <p className="text-muted-foreground mt-4 max-w-lg font-heading mx-auto md:mx-0">
                A secure terminal dashboard detailing my professional internships and engineering roles.
              </p>
            </motion.div>

            {/* Hacker Mode Toggle */}
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              onClick={() => setIsHackerMode(!isHackerMode)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-300 shadow-lg ${
                isHackerMode 
                  ? 'border-primary/50 bg-primary/10 shadow-[0_0_15px_rgba(0,255,65,0.2)]' 
                  : 'border-border/50 bg-card/50 hover:bg-card/80 hover:border-primary/30'
              }`}
            >
              <Terminal size={18} className={isHackerMode ? 'text-primary' : 'text-muted-foreground'} />
              <span className={`text-[10px] font-mono tracking-widest uppercase font-bold ${isHackerMode ? 'text-primary' : 'text-foreground'}`}>
                [ Hacker Mode ]
              </span>
            </motion.button>
          </div>

          {/* Dashboard Layout */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-[1200px] mx-auto">
            
            {/* Sidebar Timeline Tabs */}
            <div className="w-full lg:w-1/4 relative flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide lg:pl-8">
              {/* Vertical Laser Line (Desktop only) */}
              <div className="hidden lg:block absolute left-2 top-8 bottom-8 w-[2px] bg-border/30 rounded-full overflow-hidden">
                <motion.div 
                  className="w-full bg-gradient-to-b from-transparent via-primary to-transparent h-32"
                  animate={{ y: ['-100%', '400%'] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                />
              </div>

              {experiences.map((exp) => {
                const isActive = activeId === exp.id;
                const isOngoing = exp.status === 'Ongoing';
                const nodeColor = isActive ? (isOngoing ? 'bg-accent shadow-[0_0_12px_rgba(216,180,254,0.8)]' : 'bg-primary shadow-[0_0_12px_rgba(0,255,65,0.8)]') : 'bg-border/50 group-hover:bg-primary/50';
                
                return (
                  <button
                    key={exp.id}
                    onClick={() => setActiveId(exp.id)}
                    className={`relative flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 min-w-[240px] lg:min-w-0 group ${
                      isActive 
                        ? isOngoing ? 'border-accent/50 bg-accent/10' : 'border-primary/50 bg-primary/10' 
                        : 'border-border/50 bg-card/40 hover:border-primary/30 hover:bg-card/80'
                    }`}
                  >
                    {/* Timeline Node (Desktop) */}
                    <div className="hidden lg:flex absolute -left-[29px] items-center justify-center w-3 h-3 z-10 rounded-full transition-all duration-500 bg-background border-2 border-background ring-1 ring-border/50">
                      <div className={`w-full h-full rounded-full transition-all duration-500 ${nodeColor}`} />
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {isOngoing && isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping absolute lg:hidden" />
                        )}
                        {isOngoing && (
                          <span className="w-1.5 h-1.5 rounded-full bg-accent relative z-10 lg:hidden" />
                        )}
                        <span className={`text-[10px] font-mono tracking-widest uppercase transition-colors ${isActive ? (isOngoing ? 'text-accent' : 'text-primary') : 'text-muted-foreground'}`}>
                          {exp.date}
                        </span>
                      </div>
                      <h4 className={`font-display font-bold text-sm line-clamp-1 transition-colors ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground/90'}`}>
                        {exp.company}
                      </h4>
                    </div>
                    {isActive && <ChevronRight size={16} className={`hidden lg:block ${isOngoing ? 'text-accent' : 'text-primary'}`} />}
                  </button>
                );
              })}
            </div>

            {/* Main Display Area */}
            <div className="flex-1 relative min-h-[500px] perspective-[1000px]">
              <AnimatePresence mode="wait">
                {!isHackerMode ? (
                  <motion.div
                    key={`grid-${activeId}`}
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, rotateY: -90 }}
                    transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full origin-center"
                  >
                  
                  {/* Left Column Container */}
                    <div className="col-span-1 md:col-span-5 flex flex-col gap-4">
                    {/* Bento Box 1: Role & Core Info */}
                  <div className="p-6 md:p-8 glass-panel rounded-2xl flex flex-col border border-border/50 relative overflow-hidden group h-fit">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <FolderLock size={64} />
                    </div>
                    
                    <span className={`text-[10px] font-mono uppercase tracking-widest w-fit px-2.5 py-1 rounded border mb-6 ${activeExp.status === 'Ongoing' ? 'border-accent/50 text-accent bg-accent/10' : 'border-primary/30 text-primary bg-primary/10'}`}>
                      {activeExp.status}
                    </span>
                    
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 leading-tight">
                      {activeExp.title}
                    </h3>
                    
                    <div className="mt-8 space-y-3">
                      <div className="flex items-center gap-3 text-sm font-heading text-primary/90">
                        <Briefcase size={16} className="shrink-0" /> 
                        <div className="flex-1">
                          {activeExp.company}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm font-heading text-muted-foreground">
                        <MapPin size={16} /> {activeExp.location}
                      </div>
                      <div className="flex items-center gap-3 text-sm font-heading text-muted-foreground">
                        <Calendar size={16} /> {activeExp.date}
                      </div>
                      {'link' in activeExp && activeExp.link && (
                        <div className="flex items-center gap-3 text-sm font-heading text-primary mt-4 pt-2 border-t border-border/50">
                          <ExternalLink size={16} /> 
                          <a href={activeExp.link as string} target="_blank" rel="noreferrer" className="hover:underline underline-offset-4 line-clamp-1">
                            View Project Repository
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                    
                    {/* Bento Box 3: Official Documents */}
                  <div className="p-6 glass-panel rounded-2xl border border-border/50 flex flex-col group relative overflow-hidden flex-1">
                    <div className="absolute -bottom-6 -right-6 p-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                      <FolderLock size={120} />
                    </div>
                    <div className="mb-6">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                        <FileText size={12} className="text-primary" /> Official Records
                      </h4>
                      <p className="text-[11px] text-muted-foreground/80 font-heading">
                        Verified documentation and completion records. Click to decrypt and view securely.
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 mt-6 relative z-10">
                      {activeExp.documents?.map((doc, idx) => {
                        const isOngoing = doc.url === 'ongoing';
                        const theme = idx % 2 === 0 
                          ? { text: 'text-primary', border: 'border-primary/20 hover:border-primary/50', bg: 'bg-primary/5 hover:bg-primary/10', iconBorder: 'border-border/50 group-hover/btn:border-primary/50' }
                          : { text: 'text-accent', border: 'border-accent/20 hover:border-accent/50', bg: 'bg-accent/5 hover:bg-accent/10', iconBorder: 'border-border/50 group-hover/btn:border-accent/50' };

                        return (
                          <button 
                            key={idx}
                            onClick={() => setSelectedDoc({url: doc.url, title: doc.title})}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all group/btn ${
                              isOngoing 
                                ? 'border-border/30 bg-card/40 opacity-70 cursor-not-allowed' 
                                : `${theme.border} ${theme.bg}`
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-lg bg-background flex items-center justify-center shrink-0 border border-border/50 transition-colors ${
                              isOngoing ? '' : theme.iconBorder
                            }`}>
                              {doc.type === 'certificate' ? <Award size={16} className={isOngoing ? 'text-muted-foreground' : theme.text} /> : <FileText size={16} className={isOngoing ? 'text-muted-foreground' : theme.text} />}
                            </div>
                            <div className="text-left">
                              <div className={`text-sm font-bold font-mono uppercase tracking-wider mb-1 ${
                                isOngoing ? 'text-muted-foreground' : theme.text
                              }`}>{doc.title}</div>
                              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                                {isOngoing ? 'Ongoing (Pending)' : 'Verified Document'}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  </div>

                  {/* Right Column Container */}
                  <div className="col-span-1 md:col-span-7 flex flex-col gap-4">
                    {/* Bento Box 2: Description & Skills */}
                  <div className="p-6 md:p-8 glass-panel rounded-2xl border border-border/50 flex flex-col h-fit">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                        <Sparkles size={12} className="text-primary" /> Key Contributions
                      </h4>
                      <ul className="space-y-4">
                        {activeExp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-[13px] text-foreground/75 font-heading leading-relaxed">
                            <span className="mt-1.5 text-primary shrink-0">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border/30">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                          <Code2 size={12} className="text-primary" /> Tech Stack Intensity
                        </h4>
                        
                        {/* View Toggle */}
                        <div className="flex items-center bg-background/50 rounded-lg p-0.5 border border-border/50">
                          <button
                            onClick={() => setSkillView('badges')}
                            className={`px-3 py-1 text-[10px] font-mono uppercase rounded-md transition-colors ${
                              skillView === 'badges' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            Badges
                          </button>
                          <button
                            onClick={() => setSkillView('radar')}
                            className={`px-3 py-1 text-[10px] font-mono uppercase rounded-md transition-colors ${
                              skillView === 'radar' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            Radar
                          </button>
                        </div>
                      </div>

                      <AnimatePresence mode="wait">
                        {skillView === 'badges' ? (
                          <motion.div
                            key="badges"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-wrap gap-2"
                          >
                            {activeExp.skills.map((skill) => (
                              <span key={skill.name} className="px-2.5 py-1 rounded text-xs font-mono tracking-wider border border-primary/20 text-primary/90 bg-primary/5">
                                {skill.name}
                              </span>
                            ))}
                          </motion.div>
                        ) : (
                          <motion.div
                            key="radar"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="h-[200px] w-full"
                          >
                            <ResponsiveContainer width="100%" height="100%">
                              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={activeExp.skills}>
                                <PolarGrid stroke="hsl(var(--border))" strokeOpacity={0.5} />
                                <PolarAngleAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontFamily: 'monospace' }} />
                                <Tooltip
                                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px', fontFamily: 'monospace' }}
                                  itemStyle={{ color: 'hsl(var(--primary))' }}
                                />
                                <Radar
                                  name="Intensity"
                                  dataKey="value"
                                  stroke={activeExp.status === 'Ongoing' ? 'hsl(var(--accent))' : 'hsl(var(--primary))'}
                                  fill={activeExp.status === 'Ongoing' ? 'hsl(var(--accent))' : 'hsl(var(--primary))'}
                                  fillOpacity={0.2}
                                />
                              </RadarChart>
                            </ResponsiveContainer>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                    
                  {/* Bottom Section: Full Width Gallery */}
                  {/* Bento Box 4: Image Gallery */}
                  <div className="p-4 glass-panel rounded-2xl border border-border/50 relative overflow-hidden h-[280px] flex-1 flex flex-col min-h-[300px]">
                    
                    {/* Top Bar with Controls */}
                    <div className="flex items-center justify-between mb-4 shrink-0 z-20">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background/80 backdrop-blur border border-border/50">
                        <ImageIcon size={14} className="text-primary" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-foreground">Mission Gallery</span>
                      </div>
                      
                      {/* Manual Navigation Controls */}
                      <div className="hidden md:flex items-center gap-2">
                        <button onClick={scrollPrev} className="w-8 h-8 rounded-full border border-primary/30 bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors">
                          <ChevronLeft size={16} />
                        </button>
                        <button onClick={scrollNext} className="w-8 h-8 rounded-full border border-primary/30 bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors">
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Horizontal Scrollable Gallery Area */}
                    <div 
                      ref={scrollRef}
                      onMouseEnter={() => setGalleryPaused(true)}
                      onMouseLeave={() => setGalleryPaused(false)}
                      onFocus={() => setGalleryPaused(true)}
                      onBlur={() => setGalleryPaused(false)}
                      className="flex gap-4 overflow-x-auto snap-x snap-mandatory h-full w-full scrollbar-hide pb-2"
                    >
                      {activeExp.gallery.map((imgSrc, index) => (
                        <div key={index} className="snap-center shrink-0 w-[85%] md:w-[60%] lg:w-[50%] h-full relative rounded-xl overflow-hidden group border border-border/30">
                          <img 
                            src={imgSrc} 
                            alt={`${activeExp.title} memory ${index + 1}`} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                          <div className="absolute bottom-4 left-4 right-4 text-xs font-mono text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            [IMG_REF_{index + 1}]
                          </div>
                        </div>
                      ))}
                      <div className="shrink-0 w-4 md:w-8" />
                    </div>

                    {/* Hint for scrolling (Mobile Only) */}
                    <div className="md:hidden absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono uppercase tracking-widest text-muted-foreground/60 pointer-events-none">
                      ← Swipe to view more →
                    </div>

                  </div>
                  </div>

                </motion.div>
                ) : (
                  <motion.div
                    key={`terminal-${activeId}`}
                    initial={{ opacity: 0, rotateY: -90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, rotateY: 90 }}
                    transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                    className="w-full h-full glass-panel rounded-2xl border border-border/50 overflow-hidden flex flex-col origin-center min-h-[500px]"
                  >
                    {/* Terminal Window Header */}
                    <div className="px-4 py-3 border-b border-border/30 bg-black/40 flex items-center justify-between shrink-0">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <div className="text-[10px] font-mono text-muted-foreground">
                        {activeExp.id}_DATA.json - node
                      </div>
                      <div className="w-10"></div>
                    </div>
                    {/* Terminal Window Content */}
                    <div className="p-6 md:p-8 bg-black/80 flex-1 overflow-y-auto font-mono text-xs md:text-sm leading-relaxed scrollbar-hide text-left">
                      <pre className="text-foreground/80 whitespace-pre-wrap break-words">
                        <span className="text-primary">const</span> <span className="text-blue-400">experienceData</span> = {'{\n'}
                        {'  '}<span className="text-accent">"id"</span>: <span className="text-yellow-300">{activeExp.id}</span>,{'\n'}
                        {'  '}<span className="text-accent">"role"</span>: <span className="text-green-400">"{activeExp.title}"</span>,{'\n'}
                        {'  '}<span className="text-accent">"company"</span>: <span className="text-green-400">"{activeExp.company}"</span>,{'\n'}
                        {'  '}<span className="text-accent">"status"</span>: <span className="text-green-400">"{activeExp.status}"</span>,{'\n'}
                        {'  '}<span className="text-accent">"timeline"</span>: <span className="text-green-400">"{activeExp.date}"</span>,{'\n'}
                        {'  '}<span className="text-accent">"tech_stack"</span>: [{'\n'}
                        {activeExp.skills.map((s, i) => (
                          <span key={i}>{'    '}<span className="text-green-400">"{s.name}"</span>: <span className="text-yellow-300">{s.value}</span>{i < activeExp.skills.length - 1 ? ',' : ''}{'\n'}</span>
                        ))}
                        {'  '}],{'\n'}
                        {'  '}<span className="text-accent">"contributions"</span>: [{'\n'}
                        {activeExp.description.map((d, i) => (
                          <span key={i}>{'    '}<span className="text-green-400">"{d}"</span>{i < activeExp.description.length - 1 ? ',' : ''}{'\n'}</span>
                        ))}
                        {'  '}],{'\n'}
                        {'  '}<span className="text-accent">"verified_documents"</span>: <span className="text-yellow-300">{activeExp.documents.length}</span>,{'\n'}
                        {'  '}<span className="text-accent">"gallery_assets"</span>: <span className="text-yellow-300">{activeExp.gallery.length}</span>{'\n'}
                        {'}'};
                      </pre>
                      <div className="mt-8 flex items-center gap-2 text-muted-foreground animate-pulse">
                        <span className="text-primary">➜</span> <span>_</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* Hide scrollbar CSS */}
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </section>

      {/* Document Modal */}
      <AnimatePresence>
        {selectedDoc && (
          <DocumentModal url={selectedDoc.url} title={selectedDoc.title} onClose={() => setSelectedDoc(null)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default ExperienceSection;
