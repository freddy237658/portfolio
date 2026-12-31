
// "id" est la clé stable qui relie chaque projet à sa description traduite
// dans src/i18n/fr.js et src/i18n/en.js (projects.items.<id>.description).
// "live" et "github" peuvent rester vides : le bouton est alors masqué.
// "privateRepo: true" affiche une icône GitHub grisée et non cliquable (dépôt privé).
// Les autres champs (titre, image, tech, liens) sont identiques dans les 2 langues.
// L'ordre compte : les 6 premiers projets sont affichés sur la page d'accueil.
const projects = [
  {
    id: "eazlypost",
    title: "EazlyPost",
    image: "/images/projects/eazlypost.jpg",
    tech: ["Nest.js","Next.js","Tailwind","TypeScript","PostgreSQL","Turborepo","Prisma ORM","pnpm workspaces" ,"docker"],
    live: "https://eazlypost.com",
    github: "",
    privateRepo: true,
  },
  {
    id: "plexis",
    title: "Plexis",
    // Image provisoire : à remplacer par une vraie capture de l'application.
    image: "/images/projects/plexis.jpg",
    tech: ["Express.js", "React", "TypeScript", "PostgreSQL", "Docker"],
    live: "https://plexis.eazlypost.com",
    github: "",
    privateRepo: true,
  },
  {
    id: "lettreai",
    title: "LettreAI",
    image: "/images/projects/LettreAI.jpg",
    tech: ["React", "Laravel", "docker", "MySQL", "Tailwind", "TypeScript"],
    live: "https://lettres.lenuxwood.com/",
    github: "https://github.com/freddy237658/lettreAIMonorepos",
  },
  {
    id: "lenuxwood",
    title: "Lenuxwood",
    image: "/images/projects/lenuxwood.jpg",
    tech: ["Laravel", "MySQL", "Reactjs", "bootstrap", "TypeScript", "Vite"],
    live: "https://lenuxwood.com",
    github: "https://github.com/freddy237658/lenuxwood-frontend",
  },
  {
    id: "legrenier",
    title: "Le Grenier",
    image: "/images/projects/legrenier.jpg",
    tech: ["Next.js", "React Native", "Expo", "TypeScript", "Convex"],
    live: "https://legrenier.cm/",
    github: "",
    privateRepo: true,
  },
  {
    id: "innovpointage",
    title: "InnovPointage",
    image: "/images/projects/innovpointage.jpg",
    tech: ["Laravel", "React", "TypeScript", "Tailwind", "PostgreSQL", "Astro", "PWA", "Docker"],
    live: "https://innovpointage.lenuxwood.com/",
    github: "https://github.com/freddy237658/Application-de-GRH",
  },
  {
    id: "innovtech",
    title: "Innovtech",
    image: "/images/projects/innovtech.jpg",
    tech: ["React", "TypeScript", "Vite", "Tailwind"],
    live: "https://innovtech-website.vercel.app/",
    github: "",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    image: "/images/projects/portfolio.jpg",
    tech: ["React", "Vite", "Tailwind", "Nodemailer"],
    live: "https://portfolio-zeta-two-15.vercel.app",
    github: "https://github.com/freddy237658/portfolio",
  },
  {
    id: "djelica",
    title: "Djelica",
    image: "/images/projects/djelica.jpg",
    tech: ["Express.js", "Next.js", "MySQL","Tailwind","TypeScript","PostgreSQL","Turborepo","Prisma ORM","pnpm workspaces" ,"docker"],
    live: "https://djelica.com",
    github: "",
    privateRepo: true,
  },
  {
    id: "lims3",
    title: "LIMS 3",
    image: "/images/projects/Lims3.jpg",
    tech: ["Laravel", "MySQL", "Reactjs", "Tailwind"],
    live: "",
    github: "https://github.com/freddy237658/gestion_de_laboratoire_scientifique",
  },
  {
    id: "collectionapp",
    title: "CollectionApp",
    image: "/images/projects/collectionapp.jpg",
    tech: ["Reactjs", "bootstrap", "TypeScript", "Vite"],
    live: "https://fredschool-tox3.vercel.app/",
    github: "https://github.com/freddy237658/CollectionApp",
  },
];

export default projects;
