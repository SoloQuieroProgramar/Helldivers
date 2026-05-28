import styles from './SupplyQueue.module.scss'

const PRIORITY_COLORS = {
  CRITICAL: '#ff4444',
  HIGH: '#ff9800',
  MEDIUM: '#ffd700',
  LOW: '#4caf50',
}

const TYPES = ['AMMUNITION', 'MEDICAL', 'EQUIPMENT', 'FOOD']

export default function SupplyQueue({ queue, nextInQueue, newSupply, setNewSupply, onEnqueue, onDequeue }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.label}>▸ COLA DE SUMINISTROS</p>
        <span className={styles.structure}>COLA FIFO</span>
      </div>

      <div className={styles.formRow}>
        <div className={styles.fieldWrap}>
          <input
            className={styles.input}
            type="text"
            placeholder="NOMBRE DEL SUMINISTRO..."
            value={newSupply.item}
            onChange={(e) => setNewSupply((prev) => ({ ...prev, item: e.target.value }))}
          />
        </div>

        <select
          className={styles.select}
          value={newSupply.type}
          onChange={(e) => setNewSupply((prev) => ({ ...prev, type: e.target.value }))}
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          className={styles.select}
          value={newSupply.priority}
          onChange={(e) => setNewSupply((prev) => ({ ...prev, priority: e.target.value }))}
        >
          {Object.keys(PRIORITY_COLORS).map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <button className={styles.enqueueBtn} onClick={onEnqueue}>
          + ENCOLAR
        </button>
      </div>

      {nextInQueue && (
        <div className={styles.nextUp}>
          <div className={styles.nextLeft}>
            <span className={styles.nextLabel}>PRÓXIMO</span>
            <span className={styles.nextItem}>{nextInQueue.item}</span>
            <span className={styles.nextBy}>{nextInQueue.requestedBy} — {nextInQueue.requestedAt}</span>
          </div>
          <button className={styles.dequeueBtn} onClick={onDequeue}>
            ▸ DESPACHAR
          </button>
        </div>
      )}

      <div className={styles.list}>
        {queue.length === 0 && (
          <p className={styles.empty}>COLA VACÍA — SIN SOLICITUDES PENDIENTES</p>
        )}
        {queue.map((item, index) => (
          <div key={item.id} className={`${styles.item} ${index === 0 ? styles.itemFirst : ''}`}>
            <span className={styles.position}>#{index + 1}</span>

            <div className={styles.itemBody}>
              <span className={styles.itemName}>{item.item}</span>
              <span className={styles.itemType}>{item.type}</span>
            </div>

            <div className={styles.itemRight}>
              <span
                className={styles.priority}
                style={{ color: PRIORITY_COLORS[item.priority], borderColor: `${PRIORITY_COLORS[item.priority]}33` }}
              >
                {item.priority}
              </span>
              <span className={styles.time}>{item.requestedAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
