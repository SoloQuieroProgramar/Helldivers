import styles from './BiomeGraph.module.scss'

const THREAT_COLORS = {
  SAFE: '#4caf50',
  LOW: '#8bc34a',
  MEDIUM: '#ffd700',
  HIGH: '#ff9800',
  EXTREME: '#ff4444',
}

const TYPE_ICONS = {
  VOLCANIC: '🌋',
  JUNGLE: '🌿',
  TUNDRA: '❄',
  DESERT: '🏜',
  WETLAND: '🌊',
  FOREST: '🌲',
  CANYON: '⛰',
  TEMPERATE: '🌍',
}

export default function BiomeGraph({ nodes, edges, selectedId, traversalResult, onSelect }) {
  const WIDTH = 700
  const HEIGHT = 420

  const getPos = (node) => ({
    x: (node.x / 100) * WIDTH,
    y: (node.y / 100) * HEIGHT,
  })

  const isInTraversal = (id) => traversalResult.some((n) => n.id === id)
  const traversalIndex = (id) => traversalResult.findIndex((n) => n.id === id)

  return (
    <div className={styles.wrapper}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className={styles.svg}
        preserveAspectRatio="xMidYMid meet"
      >
        {edges.map(({ from, to }) => {
          const a = getPos(nodes.find((n) => n.id === from))
          const b = getPos(nodes.find((n) => n.id === to))
          const isHighlighted =
            (selectedId === from || selectedId === to) ||
            (isInTraversal(from) && isInTraversal(to))

          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={`${styles.edge} ${isHighlighted ? styles.edgeActive : ''}`}
            />
          )
        })}

        {nodes.map((node) => {
          const { x, y } = getPos(node)
          const isSelected = selectedId === node.id
          const inTraversal = isInTraversal(node.id)
          const tIndex = traversalIndex(node.id)
          const color = THREAT_COLORS[node.threat]

          return (
            <g
              key={node.id}
              transform={`translate(${x}, ${y})`}
              className={styles.nodeGroup}
              onClick={() => onSelect(node.id === selectedId ? null : node.id)}
            >
              <circle
                r={isSelected ? 22 : 16}
                className={`${styles.nodeCircle} ${isSelected ? styles.nodeSelected : ''} ${inTraversal ? styles.nodeTraversal : ''}`}
                style={{ stroke: color }}
              />

              {inTraversal && (
                <circle r={26} className={styles.nodePulse} style={{ stroke: color }} />
              )}

              <text className={styles.nodeIcon} textAnchor="middle" dominantBaseline="central">
                {TYPE_ICONS[node.type] || '●'}
              </text>

              {inTraversal && (
                <text
                  x={16}
                  y={-16}
                  className={styles.traversalIndex}
                  style={{ fill: color }}
                >
                  {tIndex + 1}
                </text>
              )}

              <text
                y={isSelected ? 32 : 26}
                className={`${styles.nodeLabel} ${isSelected ? styles.nodeLabelSelected : ''}`}
                textAnchor="middle"
              >
                {node.name}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
