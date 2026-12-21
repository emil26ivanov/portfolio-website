import styles from './SectionLabel.module.css'

/** Small mono label above a section, e.g. "01  SELECTED PROJECTS". */
export default function SectionLabel({ number, children }) {
  return (
    <p className={styles.label}>
      <span className={styles.number}>{number}</span>
      {children}
    </p>
  )
}
