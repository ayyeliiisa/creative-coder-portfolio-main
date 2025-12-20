import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Mail, Phone, Github } from 'lucide-react';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.15 });

  const contactItems = [
    {
      icon: <Mail className="text-primary-foreground" size={20} />,
      label: t.contact.email,
      value: 'lisa.gehle@liwest.at',
      href: 'mailto:lisa.gehle@liwest.at',
    },
    {
      icon: <Phone className="text-primary-foreground" size={20} />,
      label: t.contact.phone,
      value: '+43 660 5529414',
      href: 'tel:+436605529414',
    },
    {
      icon: <Github className="text-primary-foreground" size={20} />,
      label: 'GitHub',
      value: 'github.com/ayyeliiisa',
      href: 'https://github.com/ayyeliiisa',
    },
  ];

  return (
    <section id="contact" className="py-16 px-4 bg-muted/30" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <h2 className={`section-title transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {t.contact.title}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className={`bg-card rounded-xl p-6 card-shadow transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            {contactItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`bg-card rounded-xl p-5 card-shadow flex items-center gap-4 transition-all duration-500 hover:card-shadow-hover hover:-translate-y-1 group ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="p-3 gradient-bg rounded-full group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <span className="text-sm text-muted-foreground block">{item.label}</span>
                  <span className="font-medium text-primary group-hover:text-accent transition-colors">
                    {item.value}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
