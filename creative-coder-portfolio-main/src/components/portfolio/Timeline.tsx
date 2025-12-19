import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GraduationCap, Briefcase, Award, Calendar } from 'lucide-react';

interface TimelineItem {
  id: number;
  year: string;
  titleDe: string;
  titleEn: string;
  descDe: string;
  descEn: string;
  type: 'education' | 'work' | 'achievement';
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    year: '2025 bis lfd.',
    titleDe: 'Portfolio & Web Projekte',
    titleEn: 'Portfolio & Web Projects',
    descDe: 'Entwicklung von Portfolio-Webseiten mit HTML, CSS und JavaScript. Erstellung interaktiver Elemente und responsiver Designs.',
    descEn: 'Development of portfolio websites with HTML, CSS and JavaScript. Creation of interactive elements and responsive designs.',
    type: 'work',
  },
  {
    id: 2,
    year: '2024 bis lfd.',
    titleDe: '3D-Druck & CAD Design',
    titleEn: '3D Printing & CAD Design',
    descDe: 'Erlernen von Fusion 360 für 3D-Modellierung. Praktische Umsetzung von Designs mit 3D-Druck Technologie.',
    descEn: 'Learning Fusion 360 for 3D modeling. Practical implementation of designs with 3D printing technology.',
    type: 'achievement',
  },
  {
    id: 3,
    year: '2024',
    titleDe: 'SQL Island Zertifizierung',
    titleEn: 'SQL Island Certification',
    descDe: 'Erfolgreich Datenbank-Grundlagen erlernt: Tabellen erstellen, Daten einfügen und komplexe Abfragen schreiben.',
    descEn: 'Successfully learned database fundamentals: creating tables, inserting data, and writing complex queries.',
    type: 'achievement',
  },
  {
    id: 4,
    year: '2023',
    titleDe: 'Hardware & PC-Bau',
    titleEn: 'Hardware & PC Building',
    descDe: 'Praktische Erfahrung im PC-Zusammenbau. Verständnis für CPU, GPU, RAM, SSD und Mainboard-Komponenten.',
    descEn: 'Practical experience in PC assembly. Understanding of CPU, GPU, RAM, SSD and motherboard components.',
    type: 'work',
  },
  {
    id: 5,
    year: '2023',
    titleDe: 'Programmier-Grundlagen',
    titleEn: 'Programming Fundamentals',
    descDe: 'Erste Schritte in HTML, CSS und JavaScript. Entwicklung eines Dino-Spiels mit Highscore-System.',
    descEn: 'First steps in HTML, CSS and JavaScript. Development of a Dino game with highscore system.',
    type: 'education',
  },
];

const iconMap = {
  education: GraduationCap,
  work: Briefcase,
  achievement: Award,
};

export function Timeline() {
  const { language } = useLanguage();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="timeline" className="py-16 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <h2 className={`section-title transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {language === 'de' ? 'Mein Werdegang' : 'My Journey'}
        </h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30 transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-8">
            {timelineData.map((item, index) => {
              const Icon = iconMap[item.type];
              const isLeft = index % 2 === 0;
              
              return (
                <div
                  key={item.id}
                  className={`relative flex items-start transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Mobile & Desktop Layout */}
                  <div className={`flex w-full items-start gap-4 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content Card */}
                    <div className={`flex-1 ml-12 md:ml-0 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-card rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
                        <div className={`flex items-center gap-2 mb-2 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
                          <Calendar size={14} className="text-muted-foreground" />
                          <span className="text-sm font-medium text-primary">{item.year}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {language === 'de' ? item.titleDe : item.titleEn}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {language === 'de' ? item.descDe : item.descEn}
                        </p>
                      </div>
                    </div>

                    {/* Center Icon (Desktop) */}
                    <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full gradient-bg shadow-lg z-10 flex-shrink-0">
                      <Icon size={20} className="text-primary-foreground" />
                    </div>

                    {/* Spacer for Desktop */}
                    <div className="hidden md:block flex-1" />
                  </div>

                  {/* Mobile Icon */}
                  <div className="absolute left-0 md:hidden flex items-center justify-center w-8 h-8 rounded-full gradient-bg shadow-lg z-10">
                    <Icon size={16} className="text-primary-foreground" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
