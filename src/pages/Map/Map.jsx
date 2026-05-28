import { useMap } from '../../hooks/useMap'
import BiomeGraph from '../../components/Map/BiomeGraph/BiomeGraph'
import BiomeCard from '../../components/Map/BiomeCard/BiomeCard'
import styles from './Map.module.scss'

export default function Map() {
  const {
    nodes,
    edges,
    selectedId,
    setSelectedId,
    selectedBiome,
    neighbors,
    traversalResult,
    traversalMode,
    runBFS,
    runDFS,
    clearTraversal,
  } = useMap()

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <p className={styles.headerSub}>▸ MAPA DE OPERACIONES</p>
          <h1 className={styles.headerTitle}>SECTORES GALÁCTICOS</h1>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.counter}>{nodes.length}</span>
          <span className={styles.counterLabel}>SECTORES</span>
        </div>
      </div>

      <div className={styles.traversalBar}>
        <p className={styles.traversalLabel}>▸ RECORRIDO DEL GRAFO</p>
        <div className={styles.traversalControls}>
          <button
            className={`${styles.traversalBtn} ${traversalMode === 'BFS' ? styles.active : ''}`}
            onClick={() => selectedId ? runBFS(selectedId) : runBFS('super-earth')}
          >
            BFS — ANCHURA
          </button>
          <button
            className={`${styles.traversalBtn} ${traversalMode === 'DFS' ? styles.active : ''}`}
            onClick={() => selectedId ? runDFS(selectedId) : runDFS('super-earth')}
          >
            DFS — PROFUNDIDAD
          </button>
          {traversalMode && (
            <button className={styles.clearBtn} onClick={clearTraversal}>
              ✕ LIMPIAR
            </button>
          )}
        </div>

        {traversalResult.length > 0 && (
          <div className={styles.traversalResult}>
            <span className={styles.traversalMode}>{traversalMode}</span>
            {traversalResult.map((n, i) => (
              <span key={n.id} className={styles.traversalNode}>
                {i > 0 && <span className={styles.arrow}>→</span>}
                {n.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className={styles.mapLayout}>
        <div className={styles.graphWrap}>
          <BiomeGraph
            nodes={nodes}
            edges={edges}
            selectedId={selectedId}
            traversalResult={traversalResult}
            onSelect={setSelectedId}
          />
          <p className={styles.graphHint}>▸ HAZ CLIC EN UN SECTOR PARA VER DETALLES</p>
        </div>

        <div className={styles.detailWrap}>
          <BiomeCard biome={selectedBiome} neighbors={neighbors} />
        </div>
      </div>
    </div>
  )
}
