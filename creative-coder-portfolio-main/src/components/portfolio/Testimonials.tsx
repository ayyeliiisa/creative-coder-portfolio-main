import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  textDe: string;
  textEn: string;
  author: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    textDe: 'Lisa-Marie hat außergewöhnliche Kreativität und technisches Verständnis bei jedem Projekt gezeigt. Ihre Fähigkeit, komplexe Probleme zu lösen, ist beeindruckend.',
    textEn: 'Lisa-Marie has shown exceptional creativity and technical understanding in every project. Her ability to solve complex problems is impressive.',
    author: 'Schulprojekt',
    role: 'Web Development'
  },
  {
    id: 2,
    textDe: 'Eine motivierte und zuverlässige Teamspielerin. Ihre 3D-Druck Designs sind immer durchdacht und präzise umgesetzt.',
    textEn: 'A motivated and reliable team player. Her 3D print designs are always well thought out and precisely implemented.',
    author: 'Workshop',
    role: '3D Design'
  },
  {
    id: 3,
    textDe: 'Beeindruckende Lernkurve und Engagement. Hat komplexe Hardware-Konzepte schnell verstanden und praktisch angewendet.',
    textEn: 'Impressive learning curve and commitment. Quickly understood complex hardware concepts and applied them practically.',
    author: 'IT Kurs',
    role: 'Hardware'
  },
];

export function Testimonials() {
  const { language } = useLanguage();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <h2 className={`section-title transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {language === 'de' ? 'Referenzen' : 'Testimonials'}
        </h2>

        <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Main Card */}
          <div className="bg-card rounded-2xl p-8 md:p-12 card-shadow relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6 text-primary/10">
              <Quote size={80} />
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 min-h-[100px]">
                "{language === 'de' ? currentTestimonial.textDe : currentTestimonial.textEn}"
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{currentTestimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{currentTestimonial.role}</p>
                </div>
                
                {/* Navigation */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToPrev}
                    className="p-2 rounded-full bg-muted hover:bg-primary/10 transition-colors"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} className="text-foreground" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="p-2 rounded-full bg-muted hover:bg-primary/10 transition-colors"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} className="text-foreground" />
                  </button>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'bg-primary w-6' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
