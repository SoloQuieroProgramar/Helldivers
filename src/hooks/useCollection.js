import { useState, useEffect } from 'react'
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'

export function useCollection(collectionName) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getAll = async (filters = []) => {
    setLoading(true)
    setError(null)
    try {
      let q = collection(db, collectionName)

      if (filters.length > 0) {
        const conditions = filters.map(([field, op, value]) => where(field, op, value))
        q = query(collection(db, collectionName), ...conditions)
      }

      const snapshot = await getDocs(q)
      const result = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      setData(result)
      return result
    } catch (err) {
      setError(err.message)
      return []
    } finally {
      setLoading(false)
    }
  }

  const add = async (payload) => {
    setError(null)
    try {
      const ref = await addDoc(collection(db, collectionName), {
        ...payload,
        createdAt: Date.now(),
      })
      const newDoc = { id: ref.id, ...payload }
      setData((prev) => [...prev, newDoc])
      return newDoc
    } catch (err) {
      setError(err.message)
      return null
    }
  }

  const update = async (id, payload) => {
    setError(null)
    try {
      await updateDoc(doc(db, collectionName, id), payload)
      setData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...payload } : item))
      )
    } catch (err) {
      setError(err.message)
    }
  }

  const remove = async (id) => {
    setError(null)
    try {
      await deleteDoc(doc(db, collectionName, id))
      setData((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return { data, loading, error, getAll, add, update, remove }
}
