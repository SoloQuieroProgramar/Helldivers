import styles from './SampleCounter.module.scss'

const SAMPLE_TYPES = [
  { key: 'common', label: 'COMÚN', color: '#aaaaaa', icon: '◆' },
  { key: 'rare', label: 'RARA', color: '#4fc3f7', icon: '◆' },
  { key: 'superRare', label: 'SUPER RARA', color: '#ce93d8', icon: '◆' },
]

export default function SampleCounter({ samples, total }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.label}>▸ MUESTRAS RECOLECTADAS</p>
        <div className={styles.total}>
          <span className={styles.totalVal}>{total}</span>
          <span className={styles.totalLabel}>TOTAL</span>
        </div>
      </div>

      <div className={styles.grid}>
        {SAMPLE_TYPES.map(({ key, label, color, icon }) => (
          <div key={key} className={styles.card}>
            <span className={styles.icon} style={{ color }}>{icon}</span>
            <div className={styles.info}>
              <span className={styles.sampleLabel}>{label}</span>
              <span className={styles.sampleVal} style={{ color }}>
                {samples[key]}
              </span>
            </div>
            <div className={styles.barWrap}>
              <div
                className={styles.bar}
                style={{
                  width: `${Math.min((samples[key] / 50) * 100, 100)}%`,
                  background: color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
