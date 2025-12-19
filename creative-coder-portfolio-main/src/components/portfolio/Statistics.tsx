import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Code, Award, Coffee, Lightbulb } from 'lucide-react';

interface Stat {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  labelDe: string;
  labelEn: string;
}

function AnimatedNumber({ value, suffix = '', isVisible }: { value: number; suffix?: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <span className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export function Statistics() {
  const { language } = useLanguage();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const stats: Stat[] = [
    { 
      icon: <Code className="text-primary" size={28} />, 
      value: 6, 
      suffix: '+',
      labelDe: 'Projekte abgeschlossen',
      labelEn: 'Projects Completed'
    },
    { 
      icon: <Award className="text-primary" size={28} />, 
      value: 4, 
      labelDe: 'Zertifikate erworben',
      labelEn: 'Certificates Earned'
    },
    { 
      icon: <Lightbulb className="text-primary" size={28} />, 
      value: 6, 
      labelDe: 'Technologien gelernt',
      labelEn: 'Technologies Learned'
    },
    { 
      icon: <Coffee className="text-primary" size={28} />, 
      value: 100, 
      suffix: '%',
      labelDe: 'Motivation',
      labelEn: 'Motivation'
    },
  ];

  return (
    <section className="py-16 px-4 bg-muted/30" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl p-6 text-center card-shadow transition-all duration-700 hover:card-shadow-hover hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} isVisible={isVisible} />
              </div>
              <p className="text-sm text-muted-foreground">
                {language === 'de' ? stat.labelDe : stat.labelEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
