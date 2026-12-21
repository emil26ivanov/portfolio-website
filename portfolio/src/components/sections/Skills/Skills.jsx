import { getSkills } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import SectionLabel from '../../ui/SectionLabel/SectionLabel.jsx'
import styles from './Skills.module.css'

export default function Skills() {
  const { lang, t } = useLanguage()

  return (
    <section id="skills" className={`container section ${styles.skills}`}>
      <SectionLabel number="02">{t.skills.label}</SectionLabel>

      <div className={styles.grid}>
        {getSkills(lang).map((group) => (
          <div key={group.key}>
            <h3 className={styles.title}>{group.title}</h3>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
