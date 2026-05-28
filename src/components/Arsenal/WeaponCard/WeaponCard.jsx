import styles from './WeaponCard.module.scss'

export default function WeaponCard({ weapon }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.type}>{weapon.type}</span>
        <span className={styles.category}>{weapon.category}</span>
      </div>

      <div className={styles.imageWrap}>
        {weapon.image ? (
          <img src={weapon.image} alt={weapon.name} className={styles.image} />
        ) : (
          <div className={styles.imagePlaceholder}>[ IMG ]</div>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{weapon.name}</h3>
        <p className={styles.desc}>{weapon.description}</p>

        <div className={styles.stats}>
          <div className={styles.statRow}>
            <span className={styles.statLabel}>DAÑO</span>
            <div className={styles.statBar}>
              <div
                className={styles.statFill}
                style={{ width: `${Math.min((weapon.damage / 700) * 100, 100)}%` }}
              />
            </div>
            <span className={styles.statVal}>{weapon.damage}</span>
          </div>
          <div className={styles.statRow}>
            <span className={styles.statLabel}>RECARGA</span>
            <div className={styles.statBar}>
              <div
                className={styles.statFill}
                style={{ width: `${Math.min((weapon.capacity / 100) * 100, 100)}%` }}
              />
            </div>
            <span className={styles.statVal}>{weapon.capacity}</span>
          </div>
          <div className={styles.statRow}>
            <span className={styles.statLabel}>RETROCESO</span>
            <div className={styles.statBar}>
              <div
                className={`${styles.statFill} ${styles.recoil}`}
                style={{ width: `${weapon.recoil}%` }}
              />
            </div>
            <span className={styles.statVal}>{weapon.recoil}</span>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.costWrap}>
            <span className={styles.costLabel}>COSTO</span>
            <span className={styles.cost}>{weapon.cost.toLocaleString()}</span>
            <span className={styles.currency}>{weapon.currency}</span>
          </div>
          <span className={styles.warbond}>{weapon.warbond}</span>
        </div>
      </div>
    </div>
  )
}
