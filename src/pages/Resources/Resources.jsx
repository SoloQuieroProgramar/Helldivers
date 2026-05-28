import { useResourcesContext } from '../../context/ResourcesContext'
import SampleCounter from '../../components/Resources/SampleCounter/SampleCounter'
import MissionLog from '../../components/Resources/MissionLog/MissionLog'
import SupplyQueue from '../../components/Resources/SupplyQueue/SupplyQueue'
import styles from './Resources.module.scss'

export default function Resources() {
  const {
    samples,
    totalSamples,
    missionLog,
    missionsLoading,
    supplyQueue,
    queueLoading,
    nextInQueue,
    queueSize,
    newSupply,
    setNewSupply,
    removeMission,
    enqueueSupply,
    dequeueSupply,
  } = useResourcesContext()

  if (missionsLoading || queueLoading) {
    return (
      <div className={styles.loader}>
        <p className={styles.loaderText}>CARGANDO DATOS OPERATIVOS...</p>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <p className={styles.headerSub}>▸ GESTIÓN DE RECURSOS</p>
          <h1 className={styles.headerTitle}>MUESTRAS Y SUMINISTROS</h1>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.statPill}>
            <span className={styles.statVal}>{missionLog.length}</span>
            <span className={styles.statLabel}>MISIONES</span>
          </div>
          <div className={styles.statPill}>
            <span className={styles.statVal}>{queueSize}</span>
            <span className={styles.statLabel}>EN COLA</span>
          </div>
        </div>
      </div>

      <div className={styles.topRow}>
        <SampleCounter samples={samples} total={totalSamples} />
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.col}>
          <MissionLog missions={missionLog} onRemove={removeMission} />
        </div>
        <div className={styles.col}>
          <SupplyQueue
            queue={supplyQueue}
            nextInQueue={nextInQueue}
            newSupply={newSupply}
            setNewSupply={setNewSupply}
            onEnqueue={enqueueSupply}
            onDequeue={dequeueSupply}
          />
        </div>
      </div>
    </div>
  )
}
