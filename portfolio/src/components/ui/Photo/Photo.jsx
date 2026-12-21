import styles from './Photo.module.css'

/** Shows `src`, or a grey placeholder with `placeholder` text when there is no image yet. */
export default function Photo({ src, alt, placeholder, className = '' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`${styles.photo} ${className}`} />
  return (
    <div className={`${styles.photo} ${styles.placeholder} ${className}`} role="img" aria-label={alt}>
      {placeholder}
    </div>
  )
}
