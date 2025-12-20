import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface SkillsProps {
  type: 'technical' | 'soft';
}

export function Skills({ type }: SkillsProps) {
  const { t } = useLanguage();
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });

  const data = type === 'technical' ? t.skills : t.softskills;
  const sectionId = type === 'technical' ? 'skills' : 'softskills';

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className={`py-16 px-4 ${type === 'soft' ? 'bg-muted/30' : ''}`}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className={`section-title transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {data.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {data.items.map((skill, index) => (
            <div
              key={skill.name}
              className={`bg-card rounded-xl p-5 card-shadow transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-card-foreground">{skill.name}</span>
                <span className={`text-sm font-bold text-primary transition-all duration-700 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`} style={{ transitionDelay: `${index * 100 + 500}ms` }}>
                  {skill.value}%
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: isVisible ? `${skill.value}%` : '0%',
                    transitionDelay: `${index * 100 + 300}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
