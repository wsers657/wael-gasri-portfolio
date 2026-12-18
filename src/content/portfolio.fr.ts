/**
 * TON ESPACE DE CONTENU
 * Modifie uniquement ce fichier pour personnaliser l'ensemble du site.
 * Images : URL externe ou fichier dans public/media/ (ex. /media/projet.jpg).
 */
export const profile = {
  initials: 'WG', firstName: 'Wael', lastName: 'Gasri', name: 'Wael Gasri', location: 'PARIS, FRANCE', email: 'gasriwael@gmail.com',
  roles: ['étudiant à Albert School', 'trésorier du Bureau des sports', 'passionné par l’entrepreneuriat'],
  introPrefix: 'Je suis',
  shortBio: 'En première année du bachelor Business, Data & AI d’Albert School et de Mines Paris – PSL, je m’intéresse à la recherche vidéo et à l’automatisation. Je cherche un stage de six semaines minimum dès juin 2027.',
  longBio: 'Comment retrouver une citation dans des heures de vidéo ? Cette question a guidé deux de mes projets en équipe. Pour Synchrone, nous avons travaillé sur des formations enregistrées. Au hackathon Hack the Feed, nous avons relié des sujets d’actualité aux vidéos et aux citations qui les documentent.',
  philosophy: 'Je pars d’une question et je cherche comment vérifier la réponse.',
  highlights: ['Français · langue maternelle', 'Anglais · langue de mes études', 'Excel · analyse de données', 'Obsidian · organisation des cours'],
  socials: { LinkedIn: 'https://www.linkedin.com/in/wael-gasri/' }
}
export const projects = [
  {
    title: 'BRUT en dance', year: 'NOV. 2026', category: 'HACK THE FEED · ALBERT SCHOOL',
    description: 'En équipe de quatre, j’ai participé au prototypage d’un outil de veille pour une rédaction. Il repère les sujets qui progressent sur TikTok, Instagram et YouTube.',
    detail: 'Avec Lovable et la recherche vidéo d’Oriane, nous avons regroupé les points de vue par sujet. Chaque dossier permet de vérifier les citations dans les vidéos d’origine et de les comparer à la presse.',
    image: '/media/digital-earth-network-small.webp', url: 'https://brut-en-dance.lovable.app/',
  },
  {
    title: 'Synchrone', year: 'OCT. 2026', category: 'BUSINESS DEEP DIVE · 2ᵉ SUR 34',
    description: 'En trois semaines, notre équipe a conçu une base de recherche pour retrouver un passage précis dans des formations vidéo. Nous avons terminé deuxièmes sur 34 équipes.',
    detail: 'J’ai contribué à préparer l’intégration dans Dataiku avec une bibliothèque Python. Deux jeux de données relient chaque vidéo à ses métadonnées et aux segments de sa transcription.',
    image: '/media/project-knowledge-base-v1.webp',
  },
  {
    title: 'Hermes', year: '2026', category: 'PROJET PERSONNEL · AGENTS IA',
    description: 'J’ai configuré des assistants sur un serveur Ubuntu pour séparer mes cours de mes projets personnels. Je les utilise depuis Telegram.',
    detail: 'Avec l’aide d’outils d’IA, je teste des routines pour préparer une recherche, organiser mon agenda et classer des notes dans Obsidian.',
    image: '/media/project-hermes-v1.webp',
  },
  {
    title: 'Révisions avec Obsidian', year: '2026', category: 'PROJET PERSONNEL · ÉTUDES',
    description: 'Je rassemble mes supports de cours, mes fiches et mes exercices dans Obsidian pour préparer mes révisions.',
    detail: 'Pour chaque notion, je prépare des questions ciblées. Si une réponse me manque, je peux revenir au support de cours et retravailler le passage concerné.',
    image: '/media/project-learning-system-v1.webp',
  },
]

export const skills = [
  { name: 'Excel', level: 'Usage académique · INDEX, EQUIV, NB.SI.ENS' },
  { name: 'Python et Dataiku', level: 'Débutant · projet Synchrone' },
  { name: 'HTML et CSS', level: 'Bases · projets personnels' },
  { name: 'Prototypage', level: 'Lovable et Shopify' },
  { name: 'Outils de projet', level: 'Git, GitHub et Obsidian' },
]

export const ambitions = { heading: 'Devenir capable de transformer une idée en système utile, autonome et durable.', description: 'Je veux apprendre à imaginer, construire et piloter mes propres projets, tout en évoluant auprès d’équipes exigeantes dans le conseil, l’IA, la finance ou les startups. À partir de juin 2027, je recherche un stage d’au moins six semaines pour contribuer, apprendre vite et gagner en expérience concrète.', items: ['Conseil & stratégie', 'Intelligence artificielle', 'Finance & entrepreneuriat', 'Automatisation utile', 'Construire en équipe'] }
export const journey = [
  { period: '2026 — 2029', type: 'FORMATION', title: 'Bachelor Business, Data & AI', organization: 'Albert School × Mines Paris – PSL, Paris', description: 'Formation pluridisciplinaire autour des bases de données, des mathématiques, de la comptabilité financière et de l’analyse de données avec Excel.', tags: ['Business', 'Data', 'IA', 'Finance'] },
  {
    period: 'NOV. 2026', type: 'HACKATHON', title: 'BRUT en dance',
    organization: 'Hack the Feed · Albert School et Oriane',
    description: 'En cinq heures, nous avons réalisé à quatre un prototype de veille éditoriale. J’ai participé au prototypage avec Lovable et à la recherche de vidéos avec Oriane.',
    tags: ['Recherche vidéo', 'Prototypage', 'Travail en équipe'],
  },
  { period: 'SEPT. 2026 — AUJOURD’HUI', type: 'PROJET PERSONNEL', title: 'Agents IA & workflows', organization: 'Projet personnel', description: 'Exploration des agents IA, d’OpenClaw et de workflows d’automatisation. Mise en place d’un environnement Hermes sur VPS Ubuntu avec accès Telegram et profils séparés.', tags: ['Hermes', 'Ubuntu VPS', 'Telegram', 'Automatisation'] },
  { period: '2026 — AUJOURD’HUI', type: 'PROJET PERSONNEL', title: 'Système d’apprentissage augmenté', organization: 'Organisation personnelle', description: 'Construction progressive d’un environnement pour centraliser les cours, produire des fiches, préparer des exercices et retrouver l’information plus facilement.', tags: ['Obsidian', 'Organisation', 'Apprentissage'] },
  { period: 'OCT. 2026', type: 'PROJET ACADÉMIQUE', title: 'Base de connaissances vidéo', organization: 'Albert School × Synchrone', description: 'Contribution à un projet d’équipe visant à rendre des vidéos et enregistrements de formation recherchables. Préparation de l’intégration Dataiku avec Python, métadonnées vidéo et segments de transcription.', tags: ['Dataiku', 'Python', 'Gestion des connaissances'] },
  { period: '2026 — AUJOURD’HUI', type: 'ENGAGEMENT ASSOCIATIF', title: 'Trésorier — Bureau des sports', organization: 'Albert School × Mines Paris – PSL', description: 'Participation à la gestion financière de l’association sportive et au bon déroulement des initiatives portées par le bureau des sports.', tags: ['Gestion budgétaire', 'Organisation', 'Responsabilité'] },
  { period: '2026', type: 'ENGAGEMENT', title: 'Albert Junior Consulting', organization: 'Albert School, Paris', description: 'Membre récemment intégré à la Junior Consulting, avec l’envie de contribuer à des missions concrètes et de développer une approche professionnelle du conseil.', tags: ['Conseil', 'Équipe', 'Business'] },
  { period: '2026', type: 'DIPLÔME', title: 'Baccalauréat général — Mention Très Bien', organization: 'Lycée Auguste Renoir, Alpes-Maritimes', description: 'Spécialités mathématiques et physique-chimie, complétées par l’option mathématiques expertes et des enseignements préparatoires.', tags: ['Mathématiques', 'Physique-chimie', 'Rigueur'] }
]
