import { useState, useMemo, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Lightbox } from './Lightbox';
import { Code, Printer, Cpu, ExternalLink, Search, Calendar, Wrench, ZoomIn } from 'lucide-react';

type Tab = 'programs' | 'print3d' | 'hardware' | 'all';

interface Project {
  id: string;
  icon: React.ReactNode;
  image?: string;
  link?: string;
  category: 'programs' | 'print3d' | 'hardware';
  tech?: string[];
  year?: string;
}

interface ProjectData {
  title: string;
  desc: string;
  modal: string;
}

interface TranslationStructure {
  projects?: {
    items?: Record<string, ProjectData>;
    data?: Record<string, ProjectData>;
  };
}

export function Projects() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: language === 'de' ? 'Alle' : 'All', icon: null },
    { id: 'programs', label: t.projects.tabs.programs, icon: <Code size={18} /> },
    { id: 'print3d', label: t.projects.tabs.print3d, icon: <Printer size={18} /> },
    { id: 'hardware', label: t.projects.tabs.hardware, icon: <Cpu size={18} /> },
  ];

  // hinzugefügt: stabile Funktion zum Laden von Titel/Beschreibung/Modal-Inhalt
  const getProjectData = useCallback((id: string) => {
    const tTyped = t as TranslationStructure;
    const translations = tTyped.projects?.items ?? tTyped.projects?.data;
    if (translations && translations[id]) return translations[id];

    const defaults: Record<string, { title: string; desc: string; modal: string }> = {
      dino: {
        title: language === 'de' ? 'Dino-Spiel' : 'Dino Game',
        desc: language === 'de' ? 'HTML-Spiel (Grundkenntnisse) mit Highscore, Sound und Einzelspieler-Funktion.' : 'HTML game with highscore, sound and single-player features.',
        modal: language === 'de' ? 'Ausführliche Beschreibung des Dino-Spiels.' : 'Detailed description of the dino project.'
      },
      web: {
        title: language === 'de' ? 'Webseiten Projekte' : 'Web Projects',
        desc: language === 'de' ? 'Portfolio-Webseiten mit HTML, CSS und interaktiven Elementen.' : 'Portfolio websites using HTML, CSS and interactive elements.',
        modal: language === 'de' ? 'Ausführliche Beschreibung der Webseiten-Projekte.' : 'Detailed description of the web projects.'
      },
      sql: {
        title: language === 'de' ? 'SQL Island' : 'SQL Island',
        desc: language === 'de' ? 'Datenbankprojekt: Tabellen, Daten, einfache Abfragen.' : 'Database project: tables, data and simple queries.',
        modal: language === 'de' ? 'Ausführliche Beschreibung des SQL-Projekts.' : 'Detailed description of the SQL project.'
      },
      phone: {
        title: language === 'de' ? 'Handyhalter' : 'Phone Holder',
        desc: language === 'de' ? 'Fusion 360 Modell erstellt und 3D-gedruckt.' : 'Fusion 360 model created and 3D printed.',
        modal: language === 'de' ? 'Ausführliche Beschreibung des 3D-Druck-Projekts.' : 'Detailed description of the 3D print project.'
      },
      pc: {
        title: language === 'de' ? 'PC-Zusammenbau' : 'PC Build',
        desc: language === 'de' ? 'Kenntnisse in CPU, GPU, RAM, SSD, Mainboard und praktischem Zusammenbau.' : 'Skills in CPU, GPU, RAM, SSD, motherboard and practical assembly.',
        modal: language === 'de' ? 'Ausführliche Beschreibung des PC-Builds.' : 'Detailed description of the PC build.'
      }
    };

    return defaults[id] ?? { title: id, desc: '', modal: '' };
  }, [t, language]);

  const allProjects: Project[] = useMemo(() => [
    
    { 
      id: 'dino', 
      icon: <Code className="text-primary" size={24} />, 
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop',
      category: 'programs',
      tech: ['HTML', 'CSS', 'JavaScript'],
      year: '2025 bis lfd.'
    },
    { 
      id: 'web', 
      icon: <Code className="text-primary" size={24} />, 
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=500&fit=crop',
      category: 'programs',
      tech: ['HTML', 'CSS'],
      year: '2025 bis lfd.'
    },
    { 
      id: 'sql', 
      icon: <Code className="text-primary" size={24} />, 
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=500&fit=crop',
      category: 'programs',
      tech: ['SQL', 'Database'],
      year: '2024'
    },
    { 
      id: '3d druck', 
      icon: <Printer className="text-primary" size={24} />, 
      image: 'https://images.unsplash.com/photo-1702390600380-5dc2bb300025?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      category: 'print3d',
      tech: ['Fusion 360', '3D Printing'],
      year: '2025 bis lfd.'
    },
    { 
      id: 'pc', 
      icon: <Cpu className="text-primary" size={24} />, 
      image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&h=500&fit=crop',
      category: 'hardware',
      tech: ['Hardware', 'PC Building'],
      year: '2023'
    },
  ], []);

  // korrektes Filtern der Projekte
  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter(project => {
      const data = getProjectData(project.id);
      const matchesTab = activeTab === 'all' || project.category === activeTab;
      const matchesSearch =
        q === '' ||
        data.title.toLowerCase().includes(q) ||
        data.desc.toLowerCase().includes(q) ||
        (project.tech ?? []).some(t => t.toLowerCase().includes(q));
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery, allProjects, getProjectData]);

  // Rendern der Projekte (angepasster Container + Karten)
  return (
    <section ref={ref} className="py-10">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Titel */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-primary mb-2">{t?.projects?.title ?? (language === 'de' ? 'Projekte' : 'Projects')}</h2>
          <div className="w-24 h-0.5 bg-primary/60 rounded" />
        </div>

        {/* Suche + Tabs */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex-1 max-w-lg">
            <label className="relative block">
              <span className="sr-only">Search</span>
              <span className="absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                <Search size={16} />
              </span>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t?.projects?.searchPlaceholder ?? (language === 'de' ? 'Projekte durchsuchen...' : 'Search projects...')}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-input border border-transparent focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="flex gap-3 items-center">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  activeTab === tab.id ? 'bg-primary text-white' : 'bg-muted/30 text-muted-foreground'
                } flex items-center gap-2`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {filteredProjects.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground">Keine Projekte gefunden.</p>
          ) : (
            filteredProjects.map(project => {
              const data = getProjectData(project.id);
              return (
                <article
                  key={project.id}
                  className="bg-card/70 rounded-lg overflow-hidden shadow-xl transition hover:shadow-2xl h-full flex flex-col"
                >
                  <div className="h-44 overflow-hidden">
                    {project.image && (
                      <img
                        src={project.image}
                        alt={data.title}
                        className="w-full h-full object-cover transform transition-transform hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2 gap-4">
                      <h3 className="text-lg font-semibold">{data.title}</h3>
                      <span className="text-sm text-muted-foreground">{project.year}</span>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{data.desc}</p>

                    <div className="flex gap-2 flex-wrap mb-4">
                      {(project.tech ?? []).map(tt => (
                        <span key={tt} className="text-xs px-2 py-1 bg-muted rounded">{tt}</span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex gap-2">
                        <button type="button" className="btn" onClick={() => setSelectedProject(project.id)}>
                          <ZoomIn size={16} />
                        </button>
                        {project.image && (
                          <button
                            type="button"
                            className="btn"
                            onClick={() => setLightboxImage({ src: project.image!, alt: data.title })}
                          >
                            <ExternalLink size={16} />
                          </button>
                        )}
                      </div>

                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="text-sm text-primary flex items-center gap-1">
                          {project.link} <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => { if (!open) setSelectedProject(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedProject ? getProjectData(selectedProject).title : ''}</DialogTitle>
          </DialogHeader>
          <div className="mt-2">
            <p className="text-sm text-muted-foreground">{selectedProject ? getProjectData(selectedProject).modal : ''}</p>
          </div>
        </DialogContent>
      </Dialog>

      {lightboxImage && (
        <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
      )}
    </section>
  );
}

