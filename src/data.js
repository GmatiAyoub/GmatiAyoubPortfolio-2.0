export const profile = {
  name: 'Ayoub Gmati', email: 'gmatiayouub@gmail.com', phone: '+216 28 507 819',
  whatsapp: 'https://wa.me/21628507819', github: 'https://github.com/GmatiAyoub',
  linkedin: 'https://www.linkedin.com/in/ayoub-gmati-0503a6319/',
  roles: ['Développeur Full Stack', 'Développeur Mobile', 'Freelance'],
}
export const services = [
  ['Sites & landing pages', 'Un site rapide, soigné et animé, qui donne confiance à vos visiteurs. React + Vite.'],
  ['Applications web sur mesure', 'Du back-office à la plateforme complète : React, Node.js/Express, PostgreSQL.'],
  ['API & backends sécurisés', 'API REST propres, authentification JWT, Node.js ou Spring Boot.'],
  ['Applications mobiles', 'Flutter ou Android natif, pensées pour un usage simple au quotidien.'],
  ['Réservation & paiement en ligne', 'Réservations, avis, litiges et paiement en ligne (Konnect).'],
  ['Interfaces bilingues FR / AR', 'Support complet de l’arabe (RTL) pour toucher votre vrai public.'],
]
export const projects = [
  { name: 'Lokatun', text: 'Plateforme tunisienne de location d’objets entre particuliers : réservation, évaluations mutuelles, gestion des litiges, FR/AR (RTL), notifications temps réel.', stack: ['React', 'Node/Express', 'PostgreSQL', 'Prisma', 'Konnect'], role: 'Conception et développement de bout en bout pendant mon stage chez Kernel Solutions & Innovation (6 sprints Scrum).' },
  { name: 'Vitrina', text: 'Découverte de commerces locaux : recherche géolocalisée, profils boutique, favoris et panneau d’administration.', stack: ['React', 'Node/Express', 'Sequelize', 'PostgreSQL', 'OpenStreetMap'], role: 'Conception et développement pendant mon stage à distance chez Kernel Solutions & Innovation (4 sprints Scrum).' },
  { name: 'Banque en microservices', text: 'Services transaction, compte, client et notification, avec back-office React et application Android.', stack: ['Spring Boot', 'React', 'Android', 'Docker'] },
  { name: 'AgriSmart & AgriTrac', text: 'Projets d’agriculture connectée et de traçabilité agricole à Kébili.', stack: ['React', 'Vite', 'Node.js'] },
]
export const tech = ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Spring Boot', 'PostgreSQL', 'Prisma', 'Flutter', 'Android', 'Docker', 'JWT', 'Git']
export const timeline = [
  ['Juil. – août 2026', 'Stage Full Stack · Vitrina', 'Kernel Solutions & Innovation (à distance). 4 sprints Scrum, UML.'],
  ['Juin – juil. 2026', 'Stage Full Stack · Lokatun', 'Kernel Solutions & Innovation. Développement de bout en bout, 6 sprints Scrum.'],
  ['2025', 'Stage Front-End', 'Kernel Solutions & Innovation. Interfaces React responsives, intégration d’API REST.'],
  ['2024 – 2027', 'Licence en Technologie de l’Informatique', 'Développement des Systèmes d’Information, ISET Kébili.'],
]
export const gallery = [
  ['/g1.webp', 'Ma stack : React, Node.js, Spring Boot, Flutter, PostgreSQL'],
  ['/g2.webp', 'Architecture : front React, API Node/Express, authentification JWT'],
  ['/g3.webp', 'Full Stack : web, mobile, API, base de données, DevOps'],
  ['/g4.webp', 'Mobile : Flutter et Dart, application Lokatun'],
  ['/g5.webp', 'Git/GitHub, Docker, tests et déploiement'],
  ['/g6.webp', 'Compétences, UML, microservices et plan PFE 2027'],
]

// Positions en % de la scène : [centreX, centreY, largeur]. d = ordinateur, m = téléphone (null = masqué).
export const sceneObjs = [
  { id: 'lamp', d: [11, 10, 11], m: [14, 9, 19], depth: 14, rot: -4, z: 0 },
  { id: 'noteDiscipline', d: [6, 40, 8], m: null, depth: 22, rot: -6, z: 0 },
  { id: 'noteSprint', d: [7, 62, 7.5], m: null, depth: 26, rot: 5, z: 0 },
  { id: 'boardPFE', d: [84, 12, 13], m: [52, 10, 21], depth: 12, rot: 3, z: 0 },
  { id: 'noteScrum', d: [96, 28, 5.5], m: [86, 10, 13], depth: 30, rot: -5, z: 0 },
  { id: 'monitorCode', d: [84, 45, 24], m: [84, 52, 32], depth: 18, rot: 0, z: 0 },
  { id: 'monitorMicro', d: [83, 72, 17], m: null, depth: 24, rot: 0, z: 0 },
  { id: 'plantR', d: [30, 89, 11], m: null, depth: 20, rot: 0, z: 0 },
  { id: 'phone', d: [70, 82, 7], m: [80, 83, 13], depth: 34, rot: 2, z: 1 },
  { id: 'books', d: [90, 91, 14], m: [86, 92, 24], depth: 28, rot: 0, z: 1 },
  { id: 'mug', d: [14, 86, 14], m: [14, 90, 22], depth: 30, rot: -2, z: 1 },
  { id: 'nameplate', d: [50, 94, 22], m: [50, 96, 56], depth: 10, rot: 0, z: 1 },
]
export const chips = [
  { n: 'React', d: [20, 27], m: [14, 33] }, { n: 'Node.js', d: [8, 27], m: [86, 30] },
  { n: 'Spring Boot', d: [19, 38], m: null }, { n: 'Flutter', d: [21, 50], m: [13, 56] },
  { n: 'Git', d: [9, 53], m: null }, { n: 'PostgreSQL', d: [21, 62], m: null },
  { n: 'Docker', d: [21, 72], m: [14, 72] }, { n: 'Express', d: [28, 14], m: null },
]
