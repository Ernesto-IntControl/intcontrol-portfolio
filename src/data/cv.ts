/** Contenu du CV, en français et en anglais (le même que dans les PDF de `public/cv/`). */
export type Lang = "fr" | "en";
type L = Record<Lang, string>;

export const cvFiles: Record<Lang, string> = {
  fr: "/cv/CV_Ernest_Katumbi_FR.pdf",
  en: "/cv/CV_Ernest_Katumbi_EN.pdf",
};

export const ui = {
  eyebrow: { fr: "CV", en: "Résumé" },
  titleA: { fr: "Un parcours, ", en: "A track record, " },
  titleB: { fr: "des produits livrés.", en: "products shipped." },
  intro: {
    fr: "Mon CV en français et en anglais : à lire ici ou à télécharger en PDF.",
    en: "My résumé in French and English: read it here or download the PDF.",
  },
  download: { fr: "Télécharger le CV (PDF)", en: "Download résumé (PDF)" },
  langLabel: { fr: "Langue du CV", en: "Résumé language" },
  profile: { fr: "Profil", en: "Profile" },
  experience: { fr: "Expérience", en: "Experience" },
  projects: { fr: "Projets", en: "Projects" },
  security: { fr: "Cybersécurité", en: "Cybersecurity" },
  skills: { fr: "Compétences", en: "Skills" },
  languages: { fr: "Langues", en: "Languages" },
  education: { fr: "Formation", en: "Education" },
  community: { fr: "Engagement", en: "Community" },
  tools: { fr: "Outils", en: "Tools" },
  nextText: {
    fr: "Une idée, un produit à construire ? Parlons-en.",
    en: "Got an idea or a product to build? Let's talk.",
  },
} satisfies Record<string, L>;

export const headline: L = { fr: "Software Engineer · Développeur full-stack", en: "Software Engineer · Full-stack Developer" };

export const summary: L = {
  fr: "Ingénieur logiciel full-stack et responsable technique, avec trois ans d'expérience dans la création de produits numériques. Je dirige le département Développement & Produits Numériques de JOSAR Technology & Industry : j'encadre une équipe de trois ingénieurs et je mets en production des applications web et mobiles pensées pour le marché local.",
  en: "Full-stack software engineer and technical lead with three years of experience building digital products. I head the Software Development & Digital Products department at JOSAR Technology & Industry, where I lead a team of three engineers and ship web and mobile applications built for the local market.",
};

export interface Job {
  role: L;
  org: string | L;
  period: L;
  points: L[];
}

export const jobs: Job[] = [
  {
    role: { fr: "Responsable du Département Développement & Produits Numériques", en: "Head of Software Development & Digital Products" },
    org: "JOSAR Technology & Industry · Kolwezi",
    period: { fr: "Août 2026 – aujourd'hui", en: "Aug 2026 – present" },
    points: [
      {
        fr: "Direction d'une équipe de 3 ingénieurs logiciels, rattaché directement au Directeur Général.",
        en: "Lead a team of 3 software engineers, reporting directly to the Managing Director.",
      },
      {
        fr: "Madebocar (VTC) : audit et reprise d'une base de code héritée, publication sur le Play Store et l'App Store. 200+ téléchargements en deux semaines.",
        en: "Madebocar (ride-hailing): audited and took over an inherited codebase, released it on Google Play and the App Store. 200+ downloads in two weeks.",
      },
      {
        fr: "Josar Management (caisse et gestion commerciale hors ligne) : architecture et règles métier. 5 clients pilotes.",
        en: "Josar Management (offline-first point of sale and retail management): architecture and business rules. 5 pilot clients.",
      },
      {
        fr: "Moteur de cartographie et d'itinéraires (OpenStreetMap, OSRM) alimenté par les données des véhicules Madebocar.",
        en: "Mapping and route-planning engine (OpenStreetMap, OSRM) fed by data from Madebocar vehicles.",
      },
      {
        fr: "Développement du front-end mobile de Kusoma Book (marketplace de livres).",
        en: "Building the mobile front end of Kusoma Book (book marketplace).",
      },
      {
        fr: "Mise en place du processus de livraison (Scrum, 10 étapes), du reporting à la direction et du suivi sur Trello.",
        en: "Set up the delivery process (Scrum, 10 steps), management reporting and project tracking in Trello.",
      },
    ],
  },
  {
    role: { fr: "Stagiaire développeur", en: "Software Development Intern" },
    org: "JOSAR Technology & Industry · Kolwezi",
    period: { fr: "Juin – juillet 2026", en: "Jun – Jul 2026" },
    points: [
      {
        fr: "Stage de deux mois, à l'issue duquel j'ai été recruté comme responsable du département.",
        en: "Two-month internship, after which I was hired to head the department.",
      },
    ],
  },
  {
    role: { fr: "Fondateur", en: "Founder" },
    org: "INT GLOBAL SERVICES · Kolwezi",
    period: { fr: "Nov. 2023 – aujourd'hui", en: "Nov 2023 – present" },
    points: [
      {
        fr: "Entreprise de développement sur mesure et de produits SaaS pour le marché local, aujourd'hui pôle technique de JOSAR.",
        en: "Custom software development and SaaS products for the local market; now JOSAR's technical arm.",
      },
    ],
  },
  {
    role: { fr: "Développeur web freelance", en: "Freelance Web Developer" },
    org: { fr: "Missions indépendantes", en: "Independent projects" },
    period: { fr: "", en: "" },
    points: [
      {
        fr: "Site vitrine WordPress pour une agence de livraison de carburant.",
        en: "WordPress showcase website for a fuel delivery company.",
      },
      {
        fr: "Application de facturation en ASP.NET (C#) pour un magasin.",
        en: "Invoicing application in ASP.NET (C#) for a retail store.",
      },
    ],
  },
  {
    role: { fr: "Technicien de maintenance réseau", en: "Network Maintenance Technician" },
    org: "Julbao Hotel · KLG Enterprise",
    period: { fr: "", en: "" },
    points: [
      {
        fr: "Maintenance, configuration et dépannage du réseau : routeurs, points d'accès, services réseau.",
        en: "Maintained, configured and troubleshot the network: routers, access points, network services.",
      },
    ],
  },
  {
    role: { fr: "Stagiaire développeur", en: "Software Development Intern" },
    org: "Université Jean XXIII de Kolwezi (UJKOL)",
    period: { fr: "", en: "" },
    points: [
      {
        fr: "IntFlow : application web de suivi des paiements des frais académiques.",
        en: "IntFlow: web application for tracking tuition fee payments.",
      },
    ],
  },
  {
    role: { fr: "Charcutier", en: "Deli Counter Assistant" },
    org: "S&K Supermarket",
    period: { fr: "Août 2021 – avril 2023", en: "Aug 2021 – Apr 2023" },
    points: [
      {
        fr: "Emploi étudiant, les soirs et pendant les vacances.",
        en: "Student job, evenings and holidays.",
      },
    ],
  },
];

export const projects: { name: string; text: L }[] = [
  {
    name: "Simara",
    text: {
      fr: "SaaS de supervision multi-sites (personnel, chantiers, ressources). Prototype React livré à un client pilote.",
      en: "SaaS for supervising multi-site operations (staff, work sites, resources). React prototype delivered to a pilot client.",
    },
  },
  {
    name: "Helpy",
    text: {
      fr: "Plateforme de tutorat qui met en relation des élèves et des tuteurs.",
      en: "Tutoring platform that connects students with tutors.",
    },
  },
  {
    name: "UJKOL VLAN",
    text: {
      fr: "Conception d'un réseau segmenté en VLAN pour l'Université Jean XXIII de Kolwezi.",
      en: "Designed a VLAN-segmented network for Université Jean XXIII de Kolwezi.",
    },
  },
  {
    name: "IoT",
    text: {
      fr: "Pilotage de caméras, portes, éclairage et détecteurs (incendie, mouvement) ; configuration du routeur, des serveurs IoT et des services DHCP, DNS et OSPF.",
      en: "Control of cameras, doors, lighting and fire and motion detectors; configured the router, IoT servers, DHCP, DNS and OSPF.",
    },
  },
];

export const security = {
  text: {
    fr: "Pratique de la sécurité offensive sur Hack The Box : 4 machines compromises dans le parcours Starting Point.",
    en: "Practising offensive security on Hack The Box: 4 machines owned in the Starting Point track.",
  } as L,
  tools: ["Kali Linux", "Nmap", "Burp Suite", "sqlmap", "Hydra", "Metasploit"],
};

export const skills: { title: L; items: (string | L)[] }[] = [
  { title: { fr: "Langages", en: "Languages" }, items: ["TypeScript", "JavaScript", "Python", "C#", "SQL"] },
  {
    title: { fr: "Front-end & mobile", en: "Front-end & mobile" },
    items: ["React", "Next.js", "React Native", "Capacitor", "Tailwind", "Electron"],
  },
  { title: { fr: "Back-end", en: "Back-end" }, items: ["Node.js", "NestJS", "ASP.NET", "REST", "GraphQL"] },
  {
    title: { fr: "Données", en: "Data" },
    items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Drizzle", "Entity Framework"],
  },
  {
    title: { fr: "Cloud & DevOps", en: "Cloud & DevOps" },
    items: ["Docker", "CI/CD", { fr: "AWS (en formation)", en: "AWS (in training)" }, "Vercel", "Render", "Firebase"],
  },
  {
    title: { fr: "Réseaux", en: "Networking" },
    items: ["VLAN", { fr: "Adressage IP", en: "IP addressing" }, { fr: "Routage OSPF", en: "OSPF routing" }, "DHCP", "DNS", "Firewall & ACL", "IoT"],
  },
];

export const spokenLanguages: { name: L; level: L; score: number }[] = [
  { name: { fr: "Français", en: "French" }, level: { fr: "Courant", en: "Fluent" }, score: 1 },
  { name: { fr: "Swahili", en: "Swahili" }, level: { fr: "Courant", en: "Fluent" }, score: 1 },
  { name: { fr: "Lingala", en: "Lingala" }, level: { fr: "Notions", en: "Basic" }, score: 0.45 },
  { name: { fr: "Anglais", en: "English" }, level: { fr: "Débutant", en: "Beginner" }, score: 0.2 },
];

export const education: { title: L; period: L; place: string; note?: L }[] = [
  {
    title: { fr: "Génie logiciel · Bac 4 en cours", en: "Software Engineering · Year 4 (ongoing)" },
    period: { fr: "Depuis oct. 2023", en: "Since Oct 2023" },
    place: "Sciences Informatiques · UJKOL",
  },
  {
    title: { fr: "Électromécanique · Bac 1–2", en: "Electromechanics · Years 1–2" },
    period: { fr: "2020 – 2022", en: "2020 – 2022" },
    place: "ISTC",
    note: { fr: "Réorientation vers l'informatique.", en: "Switched to computer science." },
  },
  {
    title: { fr: "Diplôme d'État · Mécanique générale", en: "State Diploma · General Mechanics" },
    period: { fr: "2019 – 2020", en: "2019 – 2020" },
    place: "Institut Elimu",
  },
];

export const community = {
  role: { fr: "Initiateur et président", en: "Initiator and President" } as L,
  period: { fr: "Déc. 2026 – aujourd'hui", en: "Dec 2026 – present" } as L,
  name: "DevCom_UJKOL",
  text: {
    fr: "Communauté de développeurs de l'université. Lancement en janvier 2027.",
    en: "University developer community. Launching in January 2027.",
  } as L,
};

export const tools: { title: L; items: L }[] = [
  { title: { fr: "Conception", en: "Design & modelling" }, items: { fr: "Figma · Enterprise Architect (UML)", en: "Figma · Enterprise Architect (UML)" } },
  { title: { fr: "Développement & tests", en: "Development & testing" }, items: { fr: "Git · GitHub · Postman · Claude (IA)", en: "Git · GitHub · Postman · Claude (AI)" } },
  { title: { fr: "Réseau", en: "Networking" }, items: { fr: "Cisco Packet Tracer · Wireshark", en: "Cisco Packet Tracer · Wireshark" } },
  { title: { fr: "Collaboration", en: "Collaboration" }, items: { fr: "Trello · Slack", en: "Trello · Slack" } },
];
