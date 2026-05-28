import styles from './Loader.module.scss'

export default function Loader() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.scanlines} />

      <div className={styles.cornerTL} />
      <div className={styles.cornerTR} />
      <div className={styles.cornerBL} />
      <div className={styles.cornerBR} />

      <div className={styles.inner}>
        <h1 className={styles.title}>HELLDIVERS</h1>
        <span className={styles.sub}>II</span>

        <div className={styles.barWrap}>
          <div className={styles.bar} />
        </div>

        <p className={styles.status}>INICIALIZANDO TERMINAL ESTRATÉGICA...</p>

        <div className={styles.dots}>
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
