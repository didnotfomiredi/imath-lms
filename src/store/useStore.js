import { useContext } from 'react'
import { StoreContext } from './storeContext.js'

export default function useStore() {
  return useContext(StoreContext)
}
