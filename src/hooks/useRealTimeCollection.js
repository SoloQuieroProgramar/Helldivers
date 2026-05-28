import { useState, useEffect, useRef } from 'react'
import {
  ref,
  push,
  set,
  remove,
  onValue,
  off,
  update,
} from 'firebase/database'
import { rtdb } from '../firebase/config'

export function useRealTimeCollection(path) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const listenerRef = useRef(null)

  useEffect(() => {
    const dbRef = ref(rtdb, path)

    listenerRef.current = onValue(dbRef, (snapshot) => {
      const raw = snapshot.val()
      if (raw) {
        const result = Object.entries(raw).map(([id, value]) => ({ id, ...value }))
        setData(result)
      } else {
        setData([])
      }
      setLoading(false)
    })

    return () => {
      if (listenerRef.current) off(dbRef)
    }
  }, [path])

  const add = async (payload) => {
    const dbRef = ref(rtdb, path)
    await push(dbRef, { ...payload, createdAt: Date.now() })
  }

  const update = async (id, payload) => {
    const dbRef = ref(rtdb, `${path}/${id}`)
    await set(dbRef, payload)
  }

  const remove = async (id) => {
    const dbRef = ref(rtdb, `${path}/${id}`)
    await remove(dbRef)
  }

  const patch = async (id, payload) => {
    const dbRef = ref(rtdb, `${path}/${id}`)
    await update(dbRef, payload)
  }

  return { data, loading, add, update, remove, patch }
}
