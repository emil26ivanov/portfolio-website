import { CV_URL, EMAIL, PROFILE_IMAGE } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import Button from '../../ui/Button/Button.jsx'
import Photo from '../../ui/Photo/Photo.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLanguage()
  const { status, headline, cv, photoAlt } = t.hero

  return (
    <section className={`container ${styles.hero}`}>
      <div className={styles.intro}>
        <Photo src={PROFILE_IMAGE} alt={photoAlt} placeholder="EI" className={styles.avatar} />
        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {status}
        </p>
      </div>

      <h1 className={styles.headline}>{headline}</h1>

      <div className={styles.ctas}>
        {CV_URL && (
          <Button href={CV_URL} download>
            {cv}
          </Button>
        )}
        <Button href={`mailto:${EMAIL}`} variant={CV_URL ? 'secondary' : 'primary'}>
          {EMAIL}
        </Button>
      </div>
    </section>
  )
}
