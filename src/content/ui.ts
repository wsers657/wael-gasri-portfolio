import * as english from './portfolio'
import * as french from './portfolio.fr'

export type Language = 'en' | 'fr'

export const content = { en: english, fr: french }

export const ui = {
  en: {
    navigation: ['Home', 'Projects', 'Profile', 'Experience'],
    navigationLabel: 'Main navigation',
    languageLabel: 'Language',
    contactLink: 'Contact me',
    footer: 'Contact me',
    home: {
      projects: 'Explore my projects',
      profile: 'View my profile',
      availability: 'Available from June 2027',
      scroll: 'SCROLL TO EXPLORE',
    },
    projects: {
      eyebrow: 'SELECTION / 01',
      title: ['Selected', 'projects.'],
      signals: ['4 projects', 'AI agents · Data · Automation', 'Personal & academic work'],
      lead: 'Two team projects and two personal experiments.',
      need: 'At Hack the Feed and with Synchrone, we explored how to',
      emphasis: 'find the right video excerpt',
      examples: ' and check it against the original recording.',
      method: 'At home, I use Hermes and Obsidian to organise my coursework and prepare for exams.',
      details: 'Project details',
      caseStudy: 'Try the prototype in French',
    },
    profile: {
      eyebrow: 'PROFILE / 02',
      title: ['About', 'me.'],
      signals: ['Business, Data & AI', 'Paris · Albert School × Mines Paris – PSL', 'Internship from June 2027'],
      overviewLabel: 'Profile at a glance',
      overview: 'AT A GLANCE',
      details: [
        { label: 'EDUCATION', title: 'Bachelor’s in Business, Data & AI', lines: ['Albert School × Mines Paris – PSL · Paris', '2026–2029'] },
        { label: 'INTERNSHIP', title: 'At least six weeks', lines: ['Available from early June 2027, with interests in consulting, AI, finance and startups.'] },
        { label: 'STUDENT INVOLVEMENT', title: 'Sports Association Treasurer', lines: ['Albert School × Mines Paris – PSL · Member of Albert Junior Consulting.'] },
      ],
      approach: 'SKILLS AND LANGUAGES',
      next: 'WHAT’S NEXT',
    },
    experience: {
      eyebrow: 'EXPERIENCE / 03',
      title: ['Education and', 'experience.'],
      signals: ['Bachelor’s · 2026–2029', 'Technical & student projects', 'Paris · Alpes-Maritimes'],
      copy: 'The projects, coursework and student activities that shape how I work and collaborate.',
      timeline: 'Experience timeline',
    },
    contact: {
      eyebrow: 'HAVE AN IDEA OR A CHALLENGE?',
      title: ['Get in', 'touch.'],
      copy: 'I’m looking for an internship of at least six weeks from June 2027. Get in touch to discuss a role or ask about a project.',
    },
  },
  fr: {
    navigation: ['Accueil', 'Projets', 'Profil', 'Parcours'],
    navigationLabel: 'Navigation principale',
    languageLabel: 'Langue',
    contactLink: 'Me contacter',
    footer: 'Me contacter',
    home: {
      projects: 'Découvrir mes projets',
      profile: 'Mon profil',
      availability: 'Disponible dès juin 2027',
      scroll: 'DÉFILER POUR EXPLORER',
    },
    projects: {
      eyebrow: 'SÉLECTION / 01',
      title: ['Projets', 'choisis.'],
      signals: ['4 projets', 'Agents IA · Data · Automatisation', 'Projets personnels et académiques'],
      lead: 'Deux projets en équipe et deux expériences personnelles.',
      need: 'Avec Synchrone et lors du hackathon Hack the Feed, nous avons cherché à',
      emphasis: 'retrouver le bon extrait vidéo',
      examples: ' et à le vérifier dans son contexte.',
      method: 'Dans mes projets personnels, j’utilise Hermes et Obsidian pour organiser mes cours et préparer mes examens.',
      details: 'Détails du projet',
      caseStudy: 'Tester le prototype',
    },
    profile: {
      eyebrow: 'PROFIL / 02',
      title: ['À propos', 'de moi.'],
      signals: ['Business, Data & AI', 'Paris · Albert School × Mines Paris – PSL', 'Stage recherché dès juin 2027'],
      overviewLabel: 'Repères du profil',
      overview: 'EN BREF',
      details: [
        { label: 'FORMATION', title: 'Bachelor Business, Data & AI', lines: ['Albert School × Mines Paris – PSL · Paris', '2026–2029'] },
        { label: 'RECHERCHE', title: 'Stage de six semaines minimum', lines: ['Disponible à partir de début juin 2027, avec un intérêt pour le conseil, l’IA, la finance et les startups.'] },
        { label: 'ENGAGEMENTS', title: 'Trésorier du Bureau des sports', lines: ['Albert School × Mines Paris – PSL · Membre d’Albert Junior Consulting.'] },
      ],
      approach: 'COMPÉTENCES ET LANGUES',
      next: 'EN LIGNE DE MIRE',
    },
    experience: {
      eyebrow: 'PARCOURS / 03',
      title: ['Formation et', 'expériences.'],
      signals: ['Bachelor · 2026–2029', 'Projets techniques et associatifs', 'Paris · Alpes-Maritimes'],
      copy: 'Les expériences, formations et engagements qui façonnent ma manière de réfléchir, de collaborer et de produire.',
      timeline: 'Chronologie du parcours',
    },
    contact: {
      eyebrow: 'UNE IDÉE ? UN DÉFI ?',
      title: ['Parlons de', 'ton projet.'],
      copy: 'Je cherche un stage de six semaines minimum dès juin 2027. Écris-moi pour échanger sur une mission ou en savoir plus sur un projet.',
    },
  },
} as const
