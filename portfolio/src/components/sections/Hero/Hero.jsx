import { CV_URL, EMAIL } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import Button from '../../ui/Button/Button.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLanguage()
  const { headline, cv } = t.hero

  return (
    <section className={`container ${styles.hero}`}>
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
