import { LanguageProvider } from '@/contexts/LanguageContext';
import { Navigation } from '@/components/portfolio/Navigation';
import { Header } from '@/components/portfolio/Header';
import { AnimatedBackground } from '@/components/portfolio/AnimatedBackground';
import { About } from '@/components/portfolio/About';
import { Statistics } from '@/components/portfolio/Statistics';
import { Timeline } from '@/components/portfolio/Timeline';
import { Projects } from '@/components/portfolio/Projects';
import { Certificates } from '@/components/portfolio/Certificates';
import { Skills } from '@/components/portfolio/Skills';
import { Testimonials } from '@/components/portfolio/Testimonials';
import { Contact } from '@/components/portfolio/Contact';
import { Footer } from '@/components/portfolio/Footer';
import { BackToTop } from '@/components/portfolio/BackToTop';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background relative">
        <AnimatedBackground />
        <div className="relative z-10">
          <Navigation />
          <Header />
          <main>
            <About />
            <Statistics />
            <Timeline />
            <Projects />
            <Certificates />
            <Skills type="technical" />
            <Skills type="soft" />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </div>
      </div>
    </LanguageProvider>
  );
};

export default Index;
