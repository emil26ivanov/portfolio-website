import styles from './Button.module.css'

/** Link styled as a pill button. variant: 'primary' (solid) | 'secondary' (outlined) */
export default function Button({ variant = 'primary', children, ...props }) {
  return (
    <a className={`${styles.button} ${styles[variant]}`} {...props}>
      {children}
    </a>
  )
}
