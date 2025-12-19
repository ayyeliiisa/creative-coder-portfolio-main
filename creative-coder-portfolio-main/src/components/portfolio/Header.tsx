import { useLanguage } from '@/contexts/LanguageContext';
import { useTypingEffect } from '@/hooks/useTypingEffect';
import { CheckCircle, Download } from 'lucide-react';

export function Header() {
  const { t, language } = useLanguage();
  
  const roles = language === 'de' 
    ? ['Web Entwicklerin', 'Hardware Enthusiast', '3D-Druck Designerin', 'Programmiererin']
    : ['Web Developer', 'Hardware Enthusiast', '3D Print Designer', 'Programmer'];
  
  const typedText = useTypingEffect({
    texts: roles,
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2500,
  });

  const handleDownloadCV = () => {
    // Create a placeholder CV download - in production, link to actual CV file
    const cvContent = language === 'de' 
      ? `LEBENSLAUF\n\nLisa-Marie Gehle\nWeb & Hardware Enthusiast\n\nKompetenzen:\n- HTML & CSS\n- JavaScript\n- Java\n- SQL\n- Fusion 360 / CAD\n- PC-Hardware\n\nZertifikate:\n- 16-stündiger Erste-Hilfe-Kurs\n- Finanzführerschein\n- SQL Island\n- Digital Skills / Rotax`
      : `CURRICULUM VITAE\n\nLisa-Marie Gehle\nWeb & Hardware Enthusiast\n\nSkills:\n- HTML & CSS\n- JavaScript\n- Java\n- SQL\n- Fusion 360 / CAD\n- PC Hardware\n\nCertificates:\n- 16-hour First Aid Course\n- Financial License\n- SQL Island\n- Digital Skills / Rotax`;
    
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lisa-Marie_Gehle_CV_${language.toUpperCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <header className="gradient-bg text-primary-foreground pt-28 pb-24 px-4 text-center relative overflow-hidden min-h-[60vh] flex items-center justify-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-foreground/3 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10">
        {/* Availability Badge */}
        <div className="mb-4 animate-fade-in flex flex-wrap gap-2 justify-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-sm font-medium backdrop-blur-sm border border-primary-foreground/20">
            👋 {language === 'de' ? 'Willkommen' : 'Welcome'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-500/20 text-sm font-medium backdrop-blur-sm border border-green-400/30 text-green-100">
            <CheckCircle size={14} className="text-green-400" />
            {language === 'de' ? 'Verfügbar für Projekte' : 'Available for Projects'}
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {t.header.name}
        </h1>
        
        <div className="h-12 md:h-14 flex items-center justify-center">
          <p className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 font-medium">
            <span className="gradient-text bg-gradient-to-r from-accent to-primary-foreground">{typedText}</span>
            <span className="animate-pulse ml-0.5 text-accent">|</span>
          </p>
        </div>
        
        <p className="text-base md:text-lg text-primary-foreground/70 max-w-xl mx-auto mt-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          {t.header.subtitle}
        </p>
        
        <div className="mt-10 flex flex-wrap gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <a 
            href="#projects" 
            className="px-6 py-3 bg-primary-foreground text-primary font-medium rounded-lg hover:bg-primary-foreground/90 transition-all hover:scale-105 shadow-lg"
          >
            {language === 'de' ? 'Projekte ansehen' : 'View Projects'}
          </a>
          <button
            onClick={handleDownloadCV}
            className="px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-all hover:scale-105 shadow-lg flex items-center gap-2"
          >
            <Download size={18} />
            {language === 'de' ? 'CV herunterladen' : 'Download CV'}
          </button>
          <a 
            href="#contact" 
            className="px-6 py-3 bg-primary-foreground/10 text-primary-foreground font-medium rounded-lg border border-primary-foreground/30 hover:bg-primary-foreground/20 transition-all hover:scale-105"
          >
            {language === 'de' ? 'Kontakt' : 'Contact'}
          </a>
        </div>
      </div>
    </header>
  );
}
