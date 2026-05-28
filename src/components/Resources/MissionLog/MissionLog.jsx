import styles from './MissionLog.module.scss'

export default function MissionLog({ missions, onRemove }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.label}>▸ HISTORIAL DE MISIONES</p>
        <span className={styles.structure}>LISTA ENLAZADA</span>
      </div>

      <div className={styles.list}>
        {missions.length === 0 && (
          <p className={styles.empty}>SIN MISIONES REGISTRADAS</p>
        )}
        {missions.map((mission, index) => (
          <div key={mission.id} className={styles.item}>
            <div className={styles.itemLeft}>
              <div className={styles.connector}>
                <span className={styles.node} />
                {index < missions.length - 1 && <span className={styles.line} />}
              </div>
            </div>

            <div className={styles.itemBody}>
              <div className={styles.itemHeader}>
                <span className={styles.planet}>{mission.planet}</span>
                <span
                  className={`${styles.result} ${
                    mission.result === 'SUCCESS' ? styles.success : styles.failed
                  }`}
                >
                  {mission.result}
                </span>
              </div>

              <p className={styles.objective}>{mission.objective}</p>

              <div className={styles.itemFooter}>
                <div className={styles.samplesMini}>
                  <span style={{ color: '#aaa' }}>◆{mission.samples.common}</span>
                  <span style={{ color: '#4fc3f7' }}>◆{mission.samples.rare}</span>
                  <span style={{ color: '#ce93d8' }}>◆{mission.samples.superRare}</span>
                </div>
                <div className={styles.meta}>
                  <span>{mission.duration}</span>
                  <span>{mission.date}</span>
                </div>
                <button
                  className={styles.removeBtn}
                  onClick={() => onRemove(mission.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
