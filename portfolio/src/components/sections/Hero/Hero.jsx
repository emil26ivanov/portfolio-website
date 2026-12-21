import { CV_URL, EMAIL } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import Button from '../../ui/Button/Button.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const { lang, t } = useLanguage()
  const { headline, cv } = t.hero
  const cvUrl = CV_URL[lang]

  return (
    <section className={`container ${styles.hero}`}>
      <h1 className={styles.headline}>{headline}</h1>

      <div className={styles.ctas}>
        {cvUrl && (
          <Button href={cvUrl} target="_blank" rel="noreferrer">
            {cv}
          </Button>
        )}
        <Button href={`mailto:${EMAIL}`} variant={cvUrl ? 'secondary' : 'primary'}>
          {EMAIL}
        </Button>
      </div>
    </section>
  )
}
