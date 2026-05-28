import styles from './SearchBar.module.scss'

const TYPES = ['ALL', 'PRIMARY', 'SECONDARY', 'SUPPORT']

export default function SearchBar({ query, setQuery, activeType, setActiveType }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrap}>
        <span className={styles.icon}>▸</span>
        <input
          className={styles.input}
          type="text"
          placeholder="BUSCAR ARMAMENTO..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button className={styles.clear} onClick={() => setQuery('')}>✕</button>
        )}
      </div>

      <div className={styles.filters}>
        {TYPES.map((type) => (
          <button
            key={type}
            className={`${styles.filter} ${activeType === type ? styles.active : ''}`}
            onClick={() => setActiveType(type)}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  )
}
