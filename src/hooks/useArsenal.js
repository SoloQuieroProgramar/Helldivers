import { useState, useMemo, useEffect } from 'react'
import { Trie } from '../helpers/dataStructures/Trie'
import { MaxHeap } from '../helpers/dataStructures/MaxHeap'
import { weapons as mockWeapons } from '../helpers/data/weapons'
import { useCollection } from './useCollection'

export function useArsenal() {
  const [query, setQuery] = useState('')
  const [activeType, setActiveType] = useState('ALL')
  const { data, loading, getAll } = useCollection('weapons')

  useEffect(() => {
    getAll()
  }, [])

  const weapons = useMemo(() => (data.length > 0 ? data : mockWeapons), [data])

  const trie = useMemo(() => {
    const t = new Trie()
    weapons.forEach((w) => t.insert(w))
    return t
  }, [weapons])

  const heap = useMemo(() => {
    const h = new MaxHeap()
    h.heapify([...weapons])
    return h
  }, [weapons])

  const topWeapons = useMemo(() => heap.topK(3), [heap])

  const searchResults = useMemo(() => {
    if (query.trim() === '') return weapons
    return trie.search(query.trim())
  }, [query, trie, weapons])

  const filteredWeapons = useMemo(() => {
    if (activeType === 'ALL') return searchResults
    return searchResults.filter((w) => w.type === activeType)
  }, [searchResults, activeType])

  return {
    query,
    setQuery,
    activeType,
    setActiveType,
    filteredWeapons,
    topWeapons,
    total: weapons.length,
    loading,
  }
}
