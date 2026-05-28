export class Graph {
  constructor() {
    this.nodes = {}
    this.adjacency = {}
  }

  addNode(biome) {
    this.nodes[biome.id] = biome
    if (!this.adjacency[biome.id]) {
      this.adjacency[biome.id] = []
    }
  }

  addEdge(fromId, toId) {
    if (!this.nodes[fromId] || !this.nodes[toId]) return

    if (!this.adjacency[fromId].includes(toId)) {
      this.adjacency[fromId].push(toId)
    }
    if (!this.adjacency[toId].includes(fromId)) {
      this.adjacency[toId].push(fromId)
    }
  }

  getNode(id) {
    return this.nodes[id] || null
  }

  getNeighbors(id) {
    return (this.adjacency[id] || []).map((nId) => this.nodes[nId])
  }

  getAllNodes() {
    return Object.values(this.nodes)
  }

  getAllEdges() {
    const edges = []
    const visited = new Set()

    for (const fromId of Object.keys(this.adjacency)) {
      for (const toId of this.adjacency[fromId]) {
        const key = [fromId, toId].sort().join('-')
        if (!visited.has(key)) {
          visited.add(key)
          edges.push({ from: fromId, to: toId })
        }
      }
    }

    return edges
  }

  bfs(startId) {
    const visited = new Set()
    const queue = [startId]
    const result = []

    visited.add(startId)

    while (queue.length > 0) {
      const current = queue.shift()
      result.push(this.nodes[current])

      for (const neighbor of this.adjacency[current] || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor)
          queue.push(neighbor)
        }
      }
    }

    return result
  }

  dfs(startId) {
    const visited = new Set()
    const result = []

    const explore = (id) => {
      visited.add(id)
      result.push(this.nodes[id])

      for (const neighbor of this.adjacency[id] || []) {
        if (!visited.has(neighbor)) {
          explore(neighbor)
        }
      }
    }

    explore(startId)
    return result
  }
}
