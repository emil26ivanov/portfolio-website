// All site copy lives here. Edit text in one place; components only render it.
import profilePhoto from '../assets/profile.jpg'

export const EMAIL = 'emil.ivanov207@gmail.com'
export const NAME = 'Emil Ivanov'

// Your photo. Set to null to show a grey placeholder instead.
export const PROFILE_IMAGE = profilePhoto

// Put your CV in /public (e.g. public/cv.pdf) and set this to './cv.pdf'.
// While empty, the "Download CV" button is hidden.
export const CV_URL = ''

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/emil26ivanov' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/emil-ivanov-8879b7414' },
]

// Projects. `href` = GitHub or live demo, `image` = screenshot import (see TODO.md).
const PROJECTS = [
  {
    id: 'servicedesk-mobile',
    name: 'ServiceDesk Mobile',
    year: '2026',
    tags: ['Swift', 'SwiftUI', 'MVVM', 'Core Location'],
    href: '',
    image: null,
    description: {
      en: 'SwiftUI iOS app to create and track IT support requests, with accounts, location, dark mode and French/English.',
      fr: 'Application iOS en SwiftUI pour créer et suivre des demandes d’intervention informatique, avec comptes, localisation, mode sombre et français/anglais.',
    },
  },
  {
    id: 'tutor-app',
    name: 'Tutor App',
    year: '2026',
    tags: ['Vue 3', 'Express', 'PostgreSQL', 'JWT'],
    href: 'https://github.com/emil26ivanov/tutor-app',
    image: null,
    description: {
      en: 'Full-stack tutoring app: students book sessions, tutors manage their slots, and an admin manages subjects.',
      fr: 'Application de tutorat full-stack : les élèves réservent des séances, les tuteurs gèrent leurs créneaux et un admin gère les matières.',
    },
  },
]

const SKILL_ITEMS = {
  web: ['HTML / CSS', 'Vue', 'React', 'Express', 'PostgreSQL'],
  mobile: ['SwiftUI', 'Xcode', 'Core Location'],
  languages: ['JavaScript', 'Swift', 'Java', 'C#', 'SQL'],
  tools: ['Git / GitHub', 'Figma', 'VS Code'],
}

const en = {
  nav: [
    { label: 'Projects', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  menu: { open: 'Menu', close: 'Close' },
  hero: {
    status: 'Open to internships — Summer 2027',
    headline: "Hi, I'm Emil — a computer science student in Montréal who builds web and mobile apps.",
    cv: 'Download CV',
    photoAlt: 'Portrait of Emil Ivanov',
  },
  work: {
    label: 'Selected projects',
    title: 'Selected work',
    screenshot: 'Project screenshot',
  },
  skills: {
    label: 'Skills',
    groups: { web: 'Web', mobile: 'Mobile', languages: 'Languages', tools: 'Tools' },
  },
  about: {
    label: 'About',
    photoAlt: 'Portrait of Emil Ivanov',
    photoPlaceholder: 'Your photo',
    statement:
      "I'm a computer science student who likes turning ideas into things people can use — websites and iOS apps. I'm looking for an internship where I can learn from a real team and ship real work.",
    facts: [
      { label: 'School', value: 'Collège Ahuntsic' },
      { label: 'Program', value: 'Computer Science Technology' },
      { label: 'Graduation', value: '[2027]' },
      { label: 'Languages', value: 'English, French' },
    ],
  },
  contact: {
    label: 'Contact',
    headline: "Let's work together.",
  },
  footer: {
    location: 'Montréal, QC',
    backToTop: 'Back to top',
  },
}

const fr = {
  nav: [
    { label: 'Projets', href: '#work' },
    { label: 'Compétences', href: '#skills' },
    { label: 'À propos', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  menu: { open: 'Menu', close: 'Fermer' },
  hero: {
    status: 'Ouvert aux stages — été 2027',
    headline: 'Salut, moi c’est Emil — étudiant en informatique à Montréal. Je crée des applications web et mobiles.',
    cv: 'Télécharger mon CV',
    photoAlt: 'Portrait d’Emil Ivanov',
  },
  work: {
    label: 'Projets choisis',
    title: 'Mes projets',
    screenshot: 'Capture du projet',
  },
  skills: {
    label: 'Compétences',
    groups: { web: 'Web', mobile: 'Mobile', languages: 'Langages', tools: 'Outils' },
  },
  about: {
    label: 'À propos',
    photoAlt: 'Portrait d’Emil Ivanov',
    photoPlaceholder: 'Votre photo',
    statement:
      'Je suis étudiant en informatique et j’aime transformer des idées en choses utiles — des sites web et des applications iOS. Je cherche un stage où je pourrai apprendre d’une vraie équipe et livrer du vrai travail.',
    facts: [
      { label: 'École', value: 'Collège Ahuntsic' },
      { label: 'Programme', value: 'Techniques de l’informatique' },
      { label: 'Diplomation', value: '[2027]' },
      { label: 'Langues', value: 'Anglais, français' },
    ],
  },
  contact: {
    label: 'Contact',
    headline: 'Travaillons ensemble.',
  },
  footer: {
    location: 'Montréal, QC',
    backToTop: 'Retour en haut',
  },
}

export const CONTENT = { en, fr }
export const LANGUAGES = ['en', 'fr']

export function getProjects(lang) {
  return PROJECTS.map(({ description, ...project }) => ({ ...project, description: description[lang] }))
}

export function getSkills(lang) {
  const titles = CONTENT[lang].skills.groups
  return Object.entries(SKILL_ITEMS).map(([key, items]) => ({ key, title: titles[key], items }))
}
