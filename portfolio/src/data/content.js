// All site copy lives here. Edit text in one place; components only render it.
import profilePhoto from '../assets/profile.jpg'
import tutorAppImage from '../assets/tutor-app.webp'
import snakeImage from '../assets/snake.png'

export const EMAIL = 'emil.ivanov207@gmail.com'
export const NAME = 'Emil Ivanov'

// Your photo. Set to null to show a grey placeholder instead.
export const PROFILE_IMAGE = profilePhoto

// CV per language (files in /public). Set to '' to hide the "Download CV" button.
export const CV_URL = {
  en: './cv-emil-ivanov-en.pdf',
  fr: './cv-emil-ivanov-fr.pdf',
}

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/emil26ivanov' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/emil-ivanov-8879b7414' },
]

// Projects. `href` = GitHub or live demo, `image` = screenshot import (see TODO.md).
const PROJECTS = [
  {
    id: 'tutor-app',
    name: 'Tutor App',
    year: '2026',
    tags: ['Vue 3', 'Express', 'PostgreSQL', 'JWT'],
    href: 'https://github.com/emil26ivanov/tutor-app',
    image: tutorAppImage,
    description: {
      en: 'A tutoring web app. Students book sessions, tutors manage their time slots and an admin manages the subjects.',
      fr: 'Une application web de tutorat. Les élèves réservent des séances, les tuteurs gèrent leurs créneaux et un admin gère les matières.',
    },
  },
  {
    id: 'snake',
    name: 'Snake',
    year: '2026',
    tags: ['Java', 'Swing'],
    href: 'https://github.com/emil26ivanov/Snake',
    image: snakeImage,
    description: {
      en: 'The classic Snake game, made in Java. Eat the food, get longer and don’t hit yourself.',
      fr: 'Le jeu Snake classique, fait en Java. On mange, on grandit et on évite de se toucher.',
    },
  },
]

const SKILL_ITEMS = {
  web: ['HTML / CSS', 'Vue', 'React', 'Express', '.NET', 'PostgreSQL'],
  mobile: ['SwiftUI', 'Jetpack Compose', 'Xcode', 'Core Location'],
  languages: ['JavaScript', 'Java', 'Kotlin', 'PHP', 'C#', 'Swift', 'SQL'],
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
    headline: "Hi, I'm Emil. I study computer science in Montréal and I build web and mobile apps.",
    cv: 'Download CV',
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
      "I like turning ideas into websites and apps that people can use. I'm looking for an internship where I can learn from a real team and do real work.",
    facts: [
      { label: 'School', value: 'Collège Ahuntsic' },
      { label: 'Program', value: 'Computer Science Technology' },
      { label: 'Graduation', value: '2027' },
      { label: 'Languages', value: 'French, English, Bulgarian' },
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
    headline: 'Salut, moi c’est Emil. J’étudie l’informatique à Montréal et je crée des applications web et mobiles.',
    cv: 'Télécharger mon CV',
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
      'J’aime transformer des idées en sites web et en applications que les gens peuvent utiliser. Je cherche un stage où je pourrai apprendre avec une vraie équipe et faire du vrai travail.',
    facts: [
      { label: 'École', value: 'Collège Ahuntsic' },
      { label: 'Programme', value: 'Techniques de l’informatique' },
      { label: 'Diplomation', value: '2027' },
      { label: 'Langues', value: 'Français, anglais, bulgare' },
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
