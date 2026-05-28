import { useNavigate } from 'react-router-dom'
import styles from './NotFound.module.scss'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className={styles.wrapper}>
      <div className={styles.scanlines} />
      <div className={styles.cornerTL} />
      <div className={styles.cornerTR} />
      <div className={styles.cornerBL} />
      <div className={styles.cornerBR} />

      <div className={styles.inner}>
        <p className={styles.code}>ERROR 404</p>
        <h1 className={styles.title}>SECTOR NO ENCONTRADO</h1>
        <p className={styles.desc}>
          LA ZONA A LA QUE INTENTAS ACCEDER NO EXISTE<br />
          O FUE DESTRUIDA POR EL ENEMIGO
        </p>
        <button className={styles.btn} onClick={() => navigate('/arsenal')}>
          ▸ VOLVER AL CUARTEL
        </button>
      </div>
    </div>
  )
}
