import { PROFILE_IMAGE } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import Fact from '../../ui/Fact/Fact.jsx'
import Photo from '../../ui/Photo/Photo.jsx'
import SectionLabel from '../../ui/SectionLabel/SectionLabel.jsx'
import styles from './About.module.css'

export default function About() {
  const { t } = useLanguage()
  const { label, photoAlt, photoPlaceholder, statement, facts } = t.about

  return (
    <section id="about" className={`container section ${styles.about}`}>
      <SectionLabel number="03">{label}</SectionLabel>

      <div className={styles.row}>
        <Photo src={PROFILE_IMAGE} alt={photoAlt} placeholder={photoPlaceholder} className={styles.photo} />

        <div className={styles.content}>
          <p className={styles.statement}>{statement}</p>
          <dl>
            {facts.map((fact) => (
              <Fact key={fact.label} {...fact} />
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
