import { NAME } from '../../../data/content.js'
import { useLanguage } from '../../../i18n/LanguageContext.js'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className={`container ${styles.footer}`}>
      <p>
        © {year} {NAME}
      </p>
      <p className={styles.location}>{t.footer.location}</p>
      <a href="#top" className={styles.backToTop}>
        {t.footer.backToTop} ↑
      </a>
    </footer>
  )
}
