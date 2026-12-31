// Dictionnaire français : chaque clé correspond à un texte affiché sur le site.
// Le fichier en.js contient exactement les mêmes clés avec les textes anglais.
const fr = {
  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    education: "Formation",
    contact: "Contact",
    contactMe: "Me contacter",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Choisir la langue",
  },
  hero: {
    badge: "Disponible pour de nouveaux projets",
    greeting: "Bonjour, je suis",
    rolePrefix: "Full-Stack",
    roleSuffix: "Web Developer",
    descriptionStart:
      "Je conçois et développe des applications web modernes, performantes et adaptées aux besoins des entreprises. Spécialisé dans le développement frontend avec",
    descriptionMiddle: "et backend avec",
    viewProjects: "Voir mes projets",
    contactMe: "Me contacter",
    discover: "Découvrir mon univers",
  },
  cv: {
    viewCv: "Voir mon CV",
  },
  about: {
    eyebrow: "À propos",
    title: "À propos de moi",
    p1: "Passionné par le développement web, j'aime transformer des idées en solutions digitales utiles, modernes et performantes.",
    p2: "Toujours curieux et en quête de nouvelles technologies, je m'implique dans chaque projet comme si c'était le mien.",
    photoAlt: "Portrait de Freddy",
    stats: {
      experience: "Années d'expérience",
      projects: "Projets réalisés",
      tech: "Technologies maîtrisées",
      clients: "Clients satisfaits",
    },
  },
  skills: {
    eyebrow: "Compétences",
    title: "Mes compétences",
  },
  projects: {
    eyebrow: "Projets",
    title: "Mes projets récents",
    seeMore: "Voir plus",
    viewProject: "Voir le projet",
    sourceCode: "Code source",
    privateRepo: "Code source privé",
    items: {
      innovpointage: {
        description:
          "Solution de pointage des employés par badge QR sur tablette, avec photo : présences, retards et absences visibles par les responsables.",
      },
      innovtech: {
        description:
          "Site web officiel d'INNOVTECH, entreprise de solutions numériques : services, expertises, réalisations et demande de projet, en français et en anglais.",
      },
      legrenier: {
        description:
          "Marketplace camerounaise pour acheter et vendre en ligne : boutiques vérifiées, paiement sécurisé et livraison.",
      },
      portfolio: {
        description:
          "Mon site personnel bilingue : projets, compétences, parcours et formulaire de contact.",
      },
      plexis: {
        description:
          "Logiciel de gestion scolaire destiné aux établissements.",
      },
      djelica: {
        description:
          "Application et plateforme digitale de gestion dédiée aux restaurateurs en Afrique.",
      },
      eazlypost: {
        description:
          "Plateforme de gestion des réseaux sociaux : création, programmation et suivi des publications depuis un seul espace.",
      },
      lettreai: {
        description:
          "Plateforme web intelligente de création, personnalisation et génération de lettres et documents administratifs avec assistance IA.",
      },
      lims3: {
        description:
          "Système de gestion de laboratoire scientifique : analyses, opérations, maintenance et rapports.",
      },
      lenuxwood: {
        description:
          "Site d'une entreprise de menuiserie et d'ameublement : catalogue, réalisations et demande de devis.",
      },
      collectionapp: {
        description:
          "Application de collecte de données pour la menuiserie Lenuxwood : infos client, meuble, dimensions, bois et prix estimé.",
      },
    },
  },
  formation: {
    eyebrow: "Formation",
    title: "Mon parcours",
    items: {
      licence: {
        degree: "Licence en Génie Logiciel",
        school: "Institut Universitaire de la cote de Douala",
        status: "Obtenu",
      },
      bts: {
        degree: "BTS en Génie Logiciel",
        school: "Institut Universitaire de la cote de Douala",
        status: "Obtenu",
      },
      bac: {
        degree: "Baccalauréat Scientifique",
        school: "Complexe Scolaire Bilingue La Bourgeonniere",
        status: "Obtenu",
      },
    },
  },
  experience: {
    eyebrow: "Expériences",
    title: "Mon parcours professionnel",
    items: {
     
      bestcorp: { period: "septembre 2026 - present" },
      Ctec: { period: "octobre 2026 - juin 2026"},
      nkcl: { period: "Août à Octobre 2025" },
      fiverr: { period: "Août 2025 - Octobre 2025" },
      Camaroes: { period: "Juillet 2024 - Septembre 2024" }, 
    },
  },
  why: {
    eyebrow: "Pourquoi me choisir",
    title: "Ce que j'apporte",
    items: {
      quality: {
        title: "Qualité",
        description: "Code propre, maintenable et respect des standards.",
      },
      performance: {
        title: "Performance",
        description: "Applications rapides, optimisées et sécurisées.",
      },
      communication: {
        title: "Communication",
        description: "Écoute, réactivité et suivi tout au long du projet.",
      },
      passion: {
        title: "Passion",
        description: "Passionné par la tech et toujours en apprentissage.",
      },
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Travaillons ensemble",
    intro:
      "Vous avez un projet en tête ? Discutons-en. Je suis disponible pour de nouvelles opportunités.",
    email: "Email",
    phone: "Téléphone",
    location: "Localisation",
    socials: "Réseaux sociaux",
    namePlaceholder: "Votre nom",
    emailPlaceholder: "Votre email",
    phonePlaceholder: "Votre téléphone (facultatif)",
    subjectPlaceholder: "Sujet",
    messagePlaceholder: "Votre message",
    send: "Envoyer le message",
    sending: "Envoi en cours...",
    success: "Merci ! Votre message est bien envoyé, je vous réponds rapidement.",
    error:
      "Le message n'a pas pu être envoyé. Écrivez-moi directement à freddynya611@gmail.com.",
  },
  projectsPage: {
    back: "Retour à l'accueil",
    eyebrow: "Projets",
    title: "Tous mes projets",
    project: "projet",
    projects: "projets",
    total: "au total.",
  },
  footer: {
    rights: "Tous droits réservés.",
    made: "Conçu et codé avec soin à Douala, Cameroun",
  },
  scrollTop: "Retour en haut",
};

export default fr;
