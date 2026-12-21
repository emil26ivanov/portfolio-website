import { getProjects } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import { padNumber } from '../../../utils/format.js'
import ProjectItem from '../../ui/ProjectItem/ProjectItem.jsx'
import SectionLabel from '../../ui/SectionLabel/SectionLabel.jsx'
import styles from './Work.module.css'

export default function Work() {
  const { lang, t } = useLanguage()
  const projects = getProjects(lang)

  return (
    <section id="work" className={`container section ${styles.work}`}>
      <div className={styles.head}>
        <div className={styles.titles}>
          <SectionLabel number="01">{t.work.label}</SectionLabel>
          <h2 className={styles.title}>{t.work.title}</h2>
        </div>
        <span className={styles.count}>({padNumber(projects.length)})</span>
      </div>

      <ul className={styles.grid}>
        {projects.map(({ id, ...project }) => (
          <ProjectItem key={id} placeholder={t.work.screenshot} {...project} />
        ))}
      </ul>
    </section>
  )
}
