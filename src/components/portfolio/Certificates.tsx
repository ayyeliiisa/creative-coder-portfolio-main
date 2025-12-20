import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Award } from 'lucide-react';

export function Certificates() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <section id="certificates" className="py-16 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <h2 className={`section-title transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {t.certificates.title}
        </h2>
        <div className="space-y-4">
          {t.certificates.items.map((cert, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl p-5 card-shadow flex items-center gap-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="p-3 gradient-bg rounded-lg">
                <Award className="text-primary-foreground" size={24} />
              </div>
              <span className="font-medium text-card-foreground">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
