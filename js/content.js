// Every text on the site lives here, in French and English.
// To add a project or an experience, add an entry to the matching list.

export const PROFILE = {
  firstName: 'Mohamed Amine',
  lastName: 'Jaanane',
  email: 'Mohamed-Amine.Jaanane@etu.univ-grenoble-alpes.fr',
  cv: 'cv/Mohamed_Amine_JAANANE_CV.pdf',
  github: 'https://github.com/MEDAMINEJAANANE21',
  linkedin: 'https://www.linkedin.com/in/mohamed-amine-jaanane/',
  location: 'Grenoble (38), France',
};

// Newest first. "link" is optional.
export const EXPERIENCES = [
  {
    title: { fr: 'Développeur backend (alternance)', en: 'Backend developer (work-study)' },
    place: 'DEF SYSTEMES',
    period: { fr: 'Sept. 2026 — en cours · Saint-Étienne', en: 'Sept. 2026 — present · Saint-Étienne' },
    points: {
      fr: [
        "Migration d'une application de bureau de VB6 vers C# / .NET avec Avalonia",
        "Développement backend en C# / .NET au sein d'une équipe de développement",
        'Application des design patterns pour un code propre, maintenable et testable',
      ],
      en: [
        'Migrating a desktop application from VB6 to C# / .NET with Avalonia',
        'Backend development in C# / .NET within a development team',
        'Applying design patterns for clean, maintainable and testable code',
      ],
    },
    tags: ['C#', '.NET', 'Avalonia', 'VB6'],
  },
  {
    title: { fr: 'Stagiaire développeur', en: 'Developer intern' },
    place: 'DEF SYSTEMES',
    period: { fr: 'Juin — août 2026 · Saint-Étienne', en: 'June — August 2026 · Saint-Étienne' },
    points: {
      fr: [
        'Produit DEF GEN : migration de code VB6 vers C# par transcompilation, automatisée à 95 % (lexer VB, réécriture en C#)',
        "Hiérarchies de classes C# pour homogénéiser l'interface graphique et réduire la taille du code",
        'Tests automatiques pour garantir un portage sans perte fonctionnelle',
      ],
      en: [
        'DEF GEN product: VB6 to C# migration by transpilation, 95% automated (VB lexer, C# rewriting)',
        'C# class hierarchies to unify the user interface and shrink the code base',
        'Automated tests to guarantee a port with no loss of features',
      ],
    },
    tags: ['C#', '.NET', 'Avalonia', 'XML', 'HL7'],
  },
  {
    title: { fr: 'Stagiaire développeur full stack', en: 'Full-stack developer intern' },
    place: 'Marsa Maroc',
    period: { fr: 'Juin — juillet 2025 · Casablanca', en: 'June — July 2025 · Casablanca' },
    points: {
      fr: [
        'Application full stack de suivi et de gestion des flux portuaires (navires, marchandises)',
        'Interface interactive et responsive avec Angular',
        'API REST avec Django et Django REST Framework',
      ],
      en: [
        'Full-stack application to track and manage port traffic (ships, cargo)',
        'Interactive, responsive interface with Angular',
        'REST API with Django and Django REST Framework',
      ],
    },
    tags: ['Angular', 'Django', 'REST'],
  },
];

export const EDUCATION = [
  {
    title: { fr: 'Master 2 MIAGE (alternance)', en: 'Master 2 MIAGE (work-study)' },
    place: 'Université Grenoble Alpes',
    link: 'https://www.univ-grenoble-alpes.fr/',
    period: { fr: 'Sept. 2027 — 2028 · à venir', en: 'Sept. 2027 — 2028 · upcoming' },
    points: {
      fr: ['Année en alternance : 12 mois, la majorité du temps en entreprise'],
      en: ['Work-study year: 12 months, mostly spent in the company'],
    },
    tags: ['Big data', 'IoT', 'BPM'],
    courses: {
      fr: [
        'Modélisation des processus métier',
        'Gestion de projets informatiques',
        'Méthodes et outils de développement logiciel',
        "Systèmes d'information spécialisés",
        'Systèmes de gestion des connaissances',
        'Big data',
        'Projet applicatif technologies émergentes (IoT)',
        'Conduite du changement',
        'Entrepreneuriat',
        'Communication interculturelle et en anglais',
        "Systèmes d'information pour l'énergie",
        "Analyse fonctionnelle en gestion d'énergie",
        "Jeu d'entreprise",
      ],
      en: [
        'Business process modelling',
        'IT project management',
        'Software development methods and tools',
        'Specialised information systems',
        'Knowledge management systems',
        'Big data',
        'Emerging technologies project (IoT)',
        'Change management',
        'Entrepreneurship',
        'Intercultural communication in English',
        'Information systems for energy',
        'Functional analysis in energy management',
        'Business simulation game',
      ],
    },
  },
  {
    title: { fr: 'Master 1 MIAGE', en: 'Master 1 MIAGE' },
    place: 'Université Grenoble Alpes',
    link: 'https://www.univ-grenoble-alpes.fr/',
    period: { fr: 'Sept. 2026 — juin 2027 · Grenoble', en: 'Sept. 2026 — June 2027 · Grenoble' },
    points: {
      fr: [
        'Méthodes informatiques appliquées à la gestion des entreprises, en alternance',
        'Projet intégrateur en équipe de six, en méthode Agile',
      ],
      en: [
        'Computer science applied to business management, as a work-study student',
        'Six-person capstone project, run with an Agile method',
      ],
    },
    tags: ['Java', 'Spring Boot', 'Kotlin', 'Angular'],
    courses: {
      fr: [
        'Contrôle de gestion',
        'Ingénierie des IHM',
        'Processus de développement logiciel',
        'Patrons et composants',
        'Système et réseaux',
        'Bases de données avancées',
        'Droit',
        'Anglais',
        'Projet intégrateur en gestion de données',
        'Analyse fonctionnelle pour la modélisation de processus',
        'Calculs financiers et statistiques',
        'Gestion financière',
        'Gestion de production',
        'Processus de développement agiles',
        'Projet modélisation des exigences et UML',
        'Projet développement mobile',
      ],
      en: [
        'Management control',
        'User interface engineering',
        'Software development process',
        'Design patterns and components',
        'Systems and networks',
        'Advanced databases',
        'Law',
        'English',
        'Capstone project in data management',
        'Functional analysis for process modelling',
        'Financial calculus and statistics',
        'Financial management',
        'Production management',
        'Agile development processes',
        'Requirements modelling and UML project',
        'Mobile development project',
      ],
    },
  },
  {
    title: { fr: 'Licence 3 MIAGE', en: 'Bachelor (3rd year) MIAGE' },
    place: 'Université Grenoble Alpes',
    link: 'https://www.univ-grenoble-alpes.fr/',
    period: { fr: 'Validée en juin 2026 · Grenoble', en: 'Completed June 2026 · Grenoble' },
    points: {
      fr: ['Modélisation de données XML, XSD et XSLT', 'Développement web et bases de données'],
      en: ['XML data modelling with XSD and XSLT', 'Web development and databases'],
    },
    tags: ['Java', 'XML', 'SQL'],
  },
  {
    title: { fr: 'Licence 3 MIAGE, mention Très Bien', en: 'Bachelor (3rd year) MIAGE, highest honours' },
    place: "EMSI, École marocaine des sciences de l'ingénieur",
    period: { fr: 'Juin 2025 · Casablanca', en: 'June 2025 · Casablanca' },
    points: {
      fr: ['Bases du génie logiciel, du développement web et des bases de données'],
      en: ['Foundations of software engineering, web development and databases'],
    },
    tags: ['Java', 'SQL', 'Python'],
  },
];

export const CATEGORIES = [
  { id: 'all', label: { fr: 'Tous', en: 'All' } },
  { id: 'fullstack', label: { fr: 'Applications web', en: 'Web apps' } },
  { id: 'data', label: { fr: 'Données', en: 'Data' } },
  { id: 'game', label: { fr: 'Jeux', en: 'Games' } },
];

export const PROJECTS = [
  {
    name: 'CyberCommandes',
    category: 'fullstack',
    image: 'img/cybercommandes.webp',
    description: {
      fr: "Prépare les tournées de livraison d'une journée : répartit les colis entre les véhicules, compare plusieurs plans en distance, temps et coût, puis imprime les feuilles de route.",
      en: "Plans a day of delivery routes: splits parcels between vehicles, compares several plans by distance, time and cost, then prints the drivers' route sheets.",
    },
    tags: ['Angular', 'Spring Boot', 'Java', 'PostgreSQL'],
    demo: 'https://cybercommandes.onrender.com',
    code: 'https://github.com/MEDAMINEJAANANE21/pi-2025-2026-groupe-7',
  },
  {
    name: 'Wydad AC',
    category: 'fullstack',
    image: 'img/wydad.webp',
    description: {
      fr: "Site de supporters du Wydad Athletic Club : histoire du club, boutique avec panier et commandes, adhésion en ligne et espace d'administration sécurisé.",
      en: 'Supporter site for Wydad Athletic Club: club history, shop with cart and orders, online membership and a secured admin area.',
    },
    tags: ['Angular', 'Spring Boot', 'JWT', 'Docker'],
    demo: 'https://clubfoot.onrender.com',
    code: 'https://github.com/MEDAMINEJAANANE21/Projet-ClubFoot',
  },
  {
    name: 'M3alem.ma',
    category: 'fullstack',
    image: 'img/m3alem.webp',
    description: {
      fr: "Place de marché open source pour réserver un professionnel à domicile au Maroc : plombier, électricien, ménage… avec comptes client, prestataire et admin.",
      en: 'Open-source marketplace to book home-service professionals in Morocco: plumbers, electricians, cleaners… with client, provider and admin accounts.',
    },
    tags: ['Node.js', 'Express', 'MongoDB', 'Vite'],
    demo: 'https://m3alem.onrender.com',
    code: 'https://github.com/MEDAMINEJAANANE21/m3alem',
  },
  {
    name: 'Cabinet Infirmier',
    category: 'data',
    image: 'img/cabinet.webp',
    description: {
      fr: "Modélisation XML d'un cabinet de soins à domicile, contrôlée par des schémas XSD, puis transformée en XSLT : tableau de bord, tournées, dossiers patients et factures.",
      en: 'XML model of a home-care nursing practice, checked with XSD schemas and turned into a site with XSLT: dashboard, rounds, patient files and invoices.',
    },
    tags: ['XML', 'XSD', 'XSLT', 'GitHub Actions'],
    demo: 'https://medaminejaanane21.github.io/CabinetInfirmier/',
    code: 'https://github.com/MEDAMINEJAANANE21/CabinetInfirmier',
  },
  {
    name: 'Memory Game',
    category: 'game',
    image: 'img/memory-game.webp',
    description: {
      fr: "Jeu web : un couloir de 20 salles à ouvrir en 10 coups pour retrouver sa mémoire, avec 5 mini-jeux de combat. La partie se sauvegarde en XML, validée par un XSD et résumée par un rapport XSLT.",
      en: 'Web game: open the doors of a 20-room corridor in 10 moves to regain your memory, with 5 battle mini-games. Saves are written as XML, checked with XSD and summarised by an XSLT report.',
    },
    tags: ['JavaScript', 'XML', 'XSD', 'XSLT'],
    demo: 'https://medaminejaanane21.github.io/memory-game/',
    code: 'https://github.com/MEDAMINEJAANANE21/memory-game',
  },
];

export const TEXT = {
  fr: {
    navAbout: 'À propos',
    navWork: 'Projets',
    navExperience: 'Expérience',
    switchLanguage: 'Passer le site en anglais',
    tagline:
      "Développeur Java / Spring Boot, en M1 MIAGE à l'Université Grenoble Alpes et en alternance chez DEF SYSTEMES. Je construis des applications web et backend, de la base de données jusqu'à l'interface.",
    status: 'Je cherche une alternance de 12 mois pour mon M2, dès septembre 2027 ou plus tôt, à Grenoble et dans les environs.',
    downloadCv: 'Télécharger mon CV',
    calendar: "Voir le calendrier de l'alternance (PDF)",
    contactMe: 'Me contacter',
    experienceTitle: 'Expérience',
    workSubtitle: 'Expérience professionnelle',
    educationSubtitle: 'Formation',
    showDetails: 'Afficher les détails',
    courses: 'Voir les cours ({count})',
    openPlace: 'Ouvrir le site',
    workTitle: 'Projets',
    searchLabel: 'Rechercher un projet',
    searchPlaceholder: 'Rechercher par nom ou technologie',
    categoryLabel: 'Catégorie',
    demoNote:
      'Les démos sont hébergées gratuitement : si une démo est en veille, la première ouverture prend environ une minute.',
    viewDemo: 'Voir la démo',
    viewCode: 'Voir le code',
    noProject: 'Aucun projet ne correspond. Effacez la recherche ou choisissez « Tous ».',
    aboutTitle: 'À propos',
    about: [
      "Je suis en M1 MIAGE à l'Université Grenoble Alpes, après une licence à l'EMSI de Casablanca obtenue avec la mention Très Bien. En parallèle, je suis développeur backend C# / .NET en alternance chez DEF SYSTEMES, où je participe à la migration d'applications de bureau de VB6 vers .NET.",
      "Je me spécialise en <strong>Java / Spring Boot</strong> et Kotlin côté serveur, avec <strong>Angular</strong> côté interface. Je m'appuie sur l'architecture hexagonale et les design patterns pour garder un code lisible, testé et facile à faire évoluer.",
      "J'aime les projets complets : modéliser les données, écrire l'API, construire l'interface, puis les mettre en ligne. Mes projets ci-dessus sont tous ouverts et testables.",
    ],
    languagesTitle: 'Langues',
    languages: 'Arabe (langue maternelle), français (bilingue), anglais (B2).',
    certificationsTitle: 'Certifications en ligne',
    certifications: [
      'Software Engineering : conception logicielle et gestion de projet (HKUST, 2025)',
      'Programmation orientée objet en C++ (EPFL, 2025)',
      'The Unix Workbench (Johns Hopkins University, 2025)',
      'Python : accès aux données web (University of Michigan, 2025)',
    ],
    cvLink: 'Télécharger mon CV',
    rights: 'Tous droits réservés.',
    legal: 'Mentions légales',
    close: 'Fermer',
    legalBody: [
      ['Éditeur', 'Ce site est édité par Mohamed Amine Jaanane, à titre personnel.'],
      [
        'Hébergement',
        'GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
      ],
      [
        'Données personnelles',
        "Ce site ne collecte aucune donnée personnelle et n'utilise aucun cookie de suivi. Le choix de la langue est gardé dans votre navigateur.",
      ],
      [
        'Propriété intellectuelle',
        'Les textes et le code de ce site appartiennent à leur auteur. Les noms et logos des projets présentés restent la propriété de leurs titulaires.',
      ],
    ],
  },
  en: {
    navAbout: 'About',
    navWork: 'Projects',
    navExperience: 'Experience',
    switchLanguage: 'Switch the site to French',
    tagline:
      'Java / Spring Boot developer, Master’s student in MIAGE at Université Grenoble Alpes and work-study developer at DEF SYSTEMES. I build web and backend applications, from the database to the interface.',
    status: 'I am looking for a 12-month work-study position for my second Master’s year, from September 2027 or earlier, in or around Grenoble.',
    downloadCv: 'Download my CV',
    calendar: 'See the work-study calendar (PDF, in French)',
    contactMe: 'Contact me',
    experienceTitle: 'Experience',
    workSubtitle: 'Work experience',
    educationSubtitle: 'Education',
    showDetails: 'Show details',
    courses: 'See the courses ({count})',
    openPlace: 'Open website',
    workTitle: 'Projects',
    searchLabel: 'Search projects',
    searchPlaceholder: 'Search by name or technology',
    categoryLabel: 'Category',
    demoNote:
      'The demos run on free hosting: if a demo is asleep, it takes about a minute to open the first time.',
    viewDemo: 'Open demo',
    viewCode: 'View code',
    noProject: 'No project matches. Clear the search or choose “All”.',
    aboutTitle: 'About',
    about: [
      'I am in the first year of a MIAGE Master’s at Université Grenoble Alpes, after a bachelor’s degree from EMSI Casablanca with highest honours. Alongside my studies, I work as a C# / .NET backend developer at DEF SYSTEMES, where I help migrate desktop applications from VB6 to .NET.',
      'I specialise in <strong>Java / Spring Boot</strong> and Kotlin on the server, with <strong>Angular</strong> on the interface. I rely on hexagonal architecture and design patterns to keep code readable, tested and easy to change.',
      'I enjoy complete projects: modelling the data, writing the API, building the interface, then putting it online. All the projects above are open and ready to try.',
    ],
    languagesTitle: 'Languages',
    languages: 'Arabic (native), French (bilingual), English (B2).',
    certificationsTitle: 'Online certifications',
    certifications: [
      'Software Engineering: software design and project management (HKUST, 2025)',
      'Object-oriented programming in C++ (EPFL, 2025)',
      'The Unix Workbench (Johns Hopkins University, 2025)',
      'Python: using web data (University of Michigan, 2025)',
    ],
    cvLink: 'Download my CV',
    rights: 'All rights reserved.',
    legal: 'Legal notice',
    close: 'Close',
    legalBody: [
      ['Publisher', 'This site is published by Mohamed Amine Jaanane, as a private individual.'],
      [
        'Hosting',
        'GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.',
      ],
      [
        'Personal data',
        'This site collects no personal data and uses no tracking cookies. Your language choice is kept in your browser.',
      ],
      [
        'Intellectual property',
        'The texts and code of this site belong to their author. Names and logos of the projects shown remain the property of their owners.',
      ],
    ],
  },
};
