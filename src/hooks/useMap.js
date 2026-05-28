import { useMemo, useState, useEffect } from 'react'
import { Graph } from '../helpers/dataStructures/Graph'
import { biomes as mockBiomes, biomeEdges } from '../helpers/data/biomes'
import { useCollection } from './useCollection'

export function useMap() {
  const [selectedId, setSelectedId] = useState(null)
  const [traversalResult, setTraversalResult] = useState([])
  const [traversalMode, setTraversalMode] = useState(null)

  const { data, getAll } = useCollection('biomes')

  useEffect(() => {
    getAll()
  }, [])

  const biomes = useMemo(() => (data.length > 0 ? data : mockBiomes), [data])

  const graph = useMemo(() => {
    const g = new Graph()
    biomes.forEach((b) => g.addNode(b))
    biomeEdges.forEach(([from, to]) => g.addEdge(from, to))
    return g
  }, [biomes])

  const selectedBiome = useMemo(
    () => (selectedId ? graph.getNode(selectedId) : null),
    [selectedId, graph]
  )

  const neighbors = useMemo(
    () => (selectedId ? graph.getNeighbors(selectedId) : []),
    [selectedId, graph]
  )

  const edges = useMemo(() => graph.getAllEdges(), [graph])
  const nodes = useMemo(() => graph.getAllNodes(), [graph])

  const runBFS = (startId) => {
    const result = graph.bfs(startId)
    setTraversalResult(result)
    setTraversalMode('BFS')
  }

  const runDFS = (startId) => {
    const result = graph.dfs(startId)
    setTraversalResult(result)
    setTraversalMode('DFS')
  }

  const clearTraversal = () => {
    setTraversalResult([])
    setTraversalMode(null)
  }

  return {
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
  }
}
