import { useState, useMemo, useEffect, useRef } from 'react'
import { Queue } from '../helpers/dataStructures/Queue'
import { LinkedList } from '../helpers/dataStructures/LinkedList'
import { useCollection } from './useCollection'
import { useRealTimeCollection } from './useRealTimeCollection'
import { initialSamples } from '../helpers/data/resources'
import { useAuth } from '../context/AuthContext'

export function useResources() {
  const { user } = useAuth()
  const uid = user?.uid

  const {
    data: firestoreMissions,
    loading: missionsLoading,
    getAll: getMissions,
    add: addMissionFS,
    remove: removeMissionFS,
  } = useCollection(`helldivers/${uid}/missions`)

  const {
    data: rtdbQueue,
    loading: queueLoading,
    add: addToQueue,
    remove: removeFromQueue,
  } = useRealTimeCollection(`supplyQueue/${uid}`)

  const [samples, setSamples] = useState(initialSamples)
  const [newSupply, setNewSupply] = useState({ item: '', type: 'AMMUNITION', priority: 'MEDIUM' })

  useEffect(() => {
    if (uid) getMissions()
  }, [uid])

  const linkedList = useMemo(() => {
    const ll = new LinkedList()
    ;[...firestoreMissions].reverse().forEach((m) => ll.prepend(m))
    return ll
  }, [firestoreMissions])

  const queue = useMemo(() => {
    const q = new Queue()
    const sorted = [...rtdbQueue].sort((a, b) => a.createdAt - b.createdAt)
    sorted.forEach((s) => q.enqueue(s))
    return q
  }, [rtdbQueue])

  const addMission = async (mission) => {
    const entry = {
      ...mission,
      date: new Date().toISOString().split('T')[0],
    }
    await addMissionFS(entry)
    setSamples((prev) => ({
      common: prev.common + (mission.samples?.common || 0),
      rare: prev.rare + (mission.samples?.rare || 0),
      superRare: prev.superRare + (mission.samples?.superRare || 0),
    }))
  }

  const removeMission = async (id) => {
    await removeMissionFS(id)
  }

  const enqueueSupply = async () => {
    if (!newSupply.item.trim()) return
    await addToQueue({
      ...newSupply,
      requestedBy: user?.displayName || 'HELLDIVER',
      requestedAt: new Date().toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    })
    setNewSupply({ item: '', type: 'AMMUNITION', priority: 'MEDIUM' })
  }

  const dequeueSupply = async () => {
    const first = queue.peek()
    if (!first) return
    await removeFromQueue(first.id)
  }

  const totalSamples = samples.common + samples.rare + samples.superRare

  return {
    samples,
    totalSamples,
    missionLog: linkedList.toArray(),
    missionsLoading,
    supplyQueue: queue.toArray(),
    queueLoading,
    queueSize: queue.size(),
    nextInQueue: queue.peek(),
    newSupply,
    setNewSupply,
    addMission,
    removeMission,
    enqueueSupply,
    dequeueSupply,
  }
}
