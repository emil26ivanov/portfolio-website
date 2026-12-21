import Photo from '../Photo/Photo.jsx'
import styles from './ProjectItem.module.css'

/** One project card: screenshot, name + year, description, tech tags. */
export default function ProjectItem({ name, year, description, tags, href, image, placeholder }) {
  const Card = href ? 'a' : 'div'
  const linkProps = href ? { href, target: '_blank', rel: 'noreferrer' } : {}

  return (
    <li>
      <Card className={styles.card} {...linkProps}>
        <Photo src={image} alt="" placeholder={placeholder} className={styles.image} />
        <div className={styles.titleRow}>
          <h3 className={styles.name}>
            {name}
            {href && (
              <span className={styles.arrow} aria-hidden="true">
                {' '}↗
              </span>
            )}
          </h3>
          <span className={styles.year}>{year}</span>
        </div>
        <p className={styles.description}>{description}</p>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      </Card>
    </li>
  )
}
