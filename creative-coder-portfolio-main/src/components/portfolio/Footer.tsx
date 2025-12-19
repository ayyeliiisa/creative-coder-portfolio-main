import { Github, Linkedin, Mail } from 'lucide-react';

const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/ayyeliiisa',
    label: 'GitHub',
  },
  {
    icon: Linkedin,
    href: 'https://linkedin.com',
    label: 'LinkedIn',
  },
  {
    icon: Mail,
    href: 'mailto:lisa.gehle@liwest.at',
    label: 'Email',
  },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="p-3 rounded-full bg-background/10 hover:bg-background/20 transition-all hover:scale-110 hover:-translate-y-1"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
          
          {/* Copyright */}
          <p className="text-sm opacity-80">
            &copy; {new Date().getFullYear()} Lisa-Marie Gehle
          </p>
        </div>
      </div>
    </footer>
  );
}
