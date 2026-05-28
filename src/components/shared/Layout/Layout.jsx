import Menu from '../Menu/Menu'
import styles from './Layout.module.scss'

export default function Layout({ children }) {
  return (
    <div className={styles.wrapper}>
      <Menu />
      <main className={styles.main}>
        <div className={styles.scanlines} />
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  )
}
