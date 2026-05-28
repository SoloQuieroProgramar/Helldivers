import { useArsenal } from '../../hooks/useArsenal'
import SearchBar from '../../components/Arsenal/SearchBar/SearchBar'
import WeaponCard from '../../components/Arsenal/WeaponCard/WeaponCard'
import styles from './Arsenal.module.scss'

export default function Arsenal() {
  const {
    query,
    setQuery,
    activeType,
    setActiveType,
    filteredWeapons,
    topWeapons,
    total,
  } = useArsenal()

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <p className={styles.headerSub}>▸ CATÁLOGO DE ARMAMENTO</p>
          <h1 className={styles.headerTitle}>ARSENAL</h1>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.counter}>{filteredWeapons.length}</span>
          <span className={styles.counterLabel}>/ {total} ARMAS</span>
        </div>
      </div>

      <div className={styles.topSection}>
        <p className={styles.topLabel}>▸ TOP 3 ARMAMENTO PREMIUM</p>
        <div className={styles.topGrid}>
          {topWeapons.map((weapon, index) => (
            <div key={weapon.id} className={styles.topCard}>
              <span className={styles.topRank}>#{index + 1}</span>
              <span className={styles.topName}>{weapon.name}</span>
              <span className={styles.topCost}>{weapon.cost.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      <SearchBar
        query={query}
        setQuery={setQuery}
        activeType={activeType}
        setActiveType={setActiveType}
      />

      {filteredWeapons.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyCode}>⚠ SIN RESULTADOS</p>
          <p className={styles.emptyMsg}>NO SE ENCONTRÓ ARMAMENTO CON ESE CRITERIO</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredWeapons.map((weapon) => (
            <WeaponCard key={weapon.id} weapon={weapon} />
          ))}
        </div>
      )}
    </div>
  )
}
