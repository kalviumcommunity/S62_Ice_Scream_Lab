import { emptyLab } from './archive'

export const STORAGE_KEY = 'ice-scream-lab'

export function readLab() {
  try {
    return { ...emptyLab, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) }
  } catch {
    return emptyLab
  }
}

// Returns false when the browser refuses, usually because photos filled the storage.
export function writeLab(lab) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lab))
    return true
  } catch {
    return false
  }
}
