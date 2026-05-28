import { createContext, useContext } from 'react'
import { useResources } from '../hooks/useResources'

const ResourcesContext = createContext()

export function ResourcesProvider({ children }) {
  const resources = useResources()

  return (
    <ResourcesContext.Provider value={resources}>
      {children}
    </ResourcesContext.Provider>
  )
}

export function useResourcesContext() {
  return useContext(ResourcesContext)
}
