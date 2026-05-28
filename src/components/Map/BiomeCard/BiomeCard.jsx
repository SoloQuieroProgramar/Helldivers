import styles from './BiomeCard.module.scss'

const THREAT_LABEL = {
  SAFE: 'ZONA SEGURA',
  LOW: 'AMENAZA BAJA',
  MEDIUM: 'AMENAZA MEDIA',
  HIGH: 'AMENAZA ALTA',
  EXTREME: 'AMENAZA EXTREMA',
}

export default function BiomeCard({ biome, neighbors }) {
  if (!biome) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyIcon}>◈</p>
        <p className={styles.emptyMsg}>SELECCIONA UN SECTOR EN EL MAPA</p>
      </div>
    )
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <p className={styles.biomeType}>{biome.type}</p>
        <span className={`${styles.threat} ${styles[biome.threat.toLowerCase()]}`}>
          {THREAT_LABEL[biome.threat]}
        </span>
      </div>

      <h2 className={styles.biomeName}>{biome.name}</h2>
      <p className={styles.biomeDesc}>{biome.description}</p>

      <div className={styles.dataGrid}>
        <div className={styles.dataItem}>
          <span className={styles.dataLabel}>TEMPERATURA</span>
          <span className={styles.dataVal}>{biome.temperature}</span>
        </div>
        <div className={styles.dataItem}>
          <span className={styles.dataLabel}>ENEMIGOS</span>
          <span className={styles.dataVal}>
            {biome.enemies.length > 0 ? biome.enemies.join(', ') : 'NINGUNO'}
          </span>
        </div>
      </div>

      <div className={styles.samples}>
        <p className={styles.samplesLabel}>▸ MUESTRAS DISPONIBLES</p>
        <div className={styles.samplesRow}>
          <div className={styles.sampleItem}>
            <span className={styles.sampleDot} style={{ background: '#aaa' }} />
            <span className={styles.sampleType}>COMÚN</span>
            <span className={styles.sampleVal}>{biome.samples.common}</span>
          </div>
          <div className={styles.sampleItem}>
            <span className={styles.sampleDot} style={{ background: '#4fc3f7' }} />
            <span className={styles.sampleType}>RARA</span>
            <span className={styles.sampleVal}>{biome.samples.rare}</span>
          </div>
          <div className={styles.sampleItem}>
            <span className={styles.sampleDot} style={{ background: '#ce93d8' }} />
            <span className={styles.sampleType}>SUPER RARA</span>
            <span className={styles.sampleVal}>{biome.samples.superRare}</span>
          </div>
        </div>
      </div>

      {neighbors.length > 0 && (
        <div className={styles.neighbors}>
          <p className={styles.neighborsLabel}>▸ SECTORES ADYACENTES</p>
          <div className={styles.neighborsList}>
            {neighbors.map((n) => (
              <span key={n.id} className={styles.neighborTag}>{n.name}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
