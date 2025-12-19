export type Language = 'de' | 'en';

export const translations = {
  de: {
    nav: {
      about: 'Über mich',
      projects: 'Projekte',
      certificates: 'Zertifikate',
      skills: 'Skills',
      strengths: 'Stärken',
      contact: 'Kontakt',
    },
    header: {
      name: 'Lisa-Marie Gehle',
      subtitle: 'Web & Hardware Enthusiast | 3D-Druck | Programmierung',
    },
    about: {
      title: 'Über mich',
      text: 'Ich bin eine zielstrebige und wissbegierige Person, die neue Herausforderungen mit Begeisterung annimmt. Technische Affinität und Organisationstalent helfen mir, Projekte effizient und präzise umzusetzen. Kreativität und Einfallsreichtum zeichnen mich aus, besonders beim Finden von Lösungen oder beim Lernen neuer Dinge. Durch meine offene und engagierte Art bin ich eine verlässliche und motivierte Mitstreiterin in jedem Team.',
    },
    projects: {
      title: 'Projekte',
      tabs: {
        programs: 'Programmkenntnisse',
        print3d: '3D-Druck',
        hardware: 'Hardware',
      },
      items: {
        dino: {
          title: 'Dino-Spiel',
          desc: 'HTML-Spiel (Grundkenntnisse) mit Highscore, Sound, Einzelspieler-Funktion und grundlegender Interaktivität.',
          modal: 'HTML-Spiel mit Highscore, Sound, Einzel- und Zwei-Spieler-Modus, Geschwindigkeitseinstellungen und Power-Ups.',
        },
        web: {
          title: 'Webseiten Projekte',
          desc: 'Portfolio-Webseiten mit HTML, CSS und interaktiven Elementen zur Präsentation von Projekten.',
          modal: 'Portfolio Webseiten mit HTML, CSS und interaktiven Elementen.',
        },
        sql: {
          title: 'SQL Island',
          desc: 'SQL-Projekt: Tabellen erstellt, Daten eingefügt, einfache Abfragen und Datenbanklogik umgesetzt.',
          modal: 'SQL Projekt: Tabellen erstellt, Daten eingefügt, einfache Abfragen.',
        },
        phone: {
          title: 'Handyhalter',
          desc: 'Fusion 360 Modell erstellt und 3D-gedruckt.',
          modal: 'Fusion 360 Modell erstellt und 3D-gedruckt.',
        },
        pc: {
          title: 'PC-Zusammenbau',
          desc: 'Kenntnisse in CPU, GPU, RAM, SSD, Mainboard und praktischem Zusammenbau eines PCs.',
          modal: 'Kenntnisse in CPU, GPU, RAM, SSD, Mainboard.',
        },
      },
    },
    certificates: {
      title: 'Zertifikate',
      items: [
        '16-stündiger Erste-Hilfe-Kurs',
        'Finanzführerschein',
        'SQL Island',
        'Digital Skills / Rotax',
      ],
    },
    skills: {
      title: 'Skills',
      items: [
        { name: 'HTML & CSS', value: 90 },
        { name: 'JavaScript', value: 80 },
        { name: 'Java', value: 70 },
        { name: 'Fusion 360 / CAD', value: 85 },
        { name: 'PC-Hardware', value: 75 },
        { name: 'SQL', value: 70 },
      ],
    },
    softskills: {
      title: 'Stärken & Soft Skills',
      items: [
        { name: 'Kreatives Problemlösen', value: 90 },
        { name: 'Präzises Arbeiten', value: 85 },
        { name: 'Teamfähigkeit', value: 80 },
        { name: 'Selbstständiges Arbeiten', value: 75 },
        { name: 'Kommunikationsfähigkeit', value: 70 },
      ],
    },
    contact: {
      title: 'Kontakt',
      email: 'E-Mail',
      phone: 'Telefon',
    },
    backToTop: 'Nach oben',
  },
  en: {
    nav: {
      about: 'About Me',
      projects: 'Projects',
      certificates: 'Certificates',
      skills: 'Skills',
      strengths: 'Strengths',
      contact: 'Contact',
    },
    header: {
      name: 'Lisa-Marie Gehle',
      subtitle: 'Web & Hardware Enthusiast | 3D Printing | Programming',
    },
    about: {
      title: 'About Me',
      text: 'I am a motivated and curious person, eager to take on new challenges with enthusiasm. Technical affinity and organizational talent help me to implement projects efficiently and precisely. Creativity and ingenuity characterize me, especially when finding solutions or learning new things. Through my open and committed nature, I am a reliable and motivated team member.',
    },
    projects: {
      title: 'Projects',
      tabs: {
        programs: 'Programming',
        print3d: '3D Printing',
        hardware: 'Hardware',
      },
      items: {
        dino: {
          title: 'Dino Game',
          desc: 'HTML game with highscore, sound, single-player function and basic interactivity.',
          modal: 'HTML game with highscore, sound, single and two-player mode, speed settings and power-ups.',
        },
        web: {
          title: 'Website Projects',
          desc: 'Portfolio websites with HTML, CSS and interactive elements for project presentation.',
          modal: 'Portfolio websites with HTML, CSS and interactive elements.',
        },
        sql: {
          title: 'SQL Island',
          desc: 'SQL project: created tables, inserted data, simple queries and database logic.',
          modal: 'SQL project: created tables, inserted data, simple queries.',
        },
        phone: {
          title: 'Phone Stand',
          desc: 'Created model in Fusion 360 and 3D printed.',
          modal: 'Created model in Fusion 360 and 3D printed.',
        },
        pc: {
          title: 'PC Assembly',
          desc: 'Knowledge in CPU, GPU, RAM, SSD, motherboard and practical PC assembly.',
          modal: 'Knowledge in CPU, GPU, RAM, SSD, motherboard.',
        },
      },
    },
    certificates: {
      title: 'Certificates',
      items: [
        '16-hour First Aid Course',
        'Financial License',
        'SQL Island',
        'Digital Skills / Rotax',
      ],
    },
    skills: {
      title: 'Skills',
      items: [
        { name: 'HTML & CSS', value: 90 },
        { name: 'JavaScript', value: 80 },
        { name: 'Java', value: 70 },
        { name: 'Fusion 360 / CAD', value: 85 },
        { name: 'PC Hardware', value: 75 },
        { name: 'SQL', value: 70 },
      ],
    },
    softskills: {
      title: 'Strengths & Soft Skills',
      items: [
        { name: 'Creative Problem Solving', value: 90 },
        { name: 'Precise Work', value: 85 },
        { name: 'Teamwork', value: 80 },
        { name: 'Independent Work', value: 75 },
        { name: 'Communication', value: 70 },
      ],
    },
    contact: {
      title: 'Contact',
      email: 'Email',
      phone: 'Phone',
    },
    backToTop: 'Back to Top',
  },
};
