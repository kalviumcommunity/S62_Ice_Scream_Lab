import { useEffect, useMemo, useState } from 'react'
import { STARTER_FLAVORS } from '../data/flavors'
import { buildArchive, cleanHandle, nextBatchId, toggleVote } from '../lib/archive'
import { LabContext } from '../lib/lab'
import { toast } from '../lib/toast'
import { readLab, STORAGE_KEY, writeLab } from '../lib/storage'

// Holds everything the visitor does and keeps it in their browser.
const LabProvider = ({ children }) => {
  const [lab, setLab] = useState(readLab)

  // Keeps two open tabs in step.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) setLab(readLab())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(() => {
    const flavors = buildArchive(STARTER_FLAVORS, lab)

    // Nothing changes on screen unless it was saved, so the two never disagree.
    const save = (changes) => {
      const next = { ...lab, ...changes }
      const saved = writeLab(next)
      if (saved) setLab(next)
      else toast('Browser storage is full or blocked, so that was not saved.')
      return saved
    }

    return {
      flavors,
      user: lab.user,
      login: (handle) => save({ user: cleanHandle(handle) }),
      logout: () => save({ user: null }),
      vote: (id, choice) => save({ votes: toggleVote(lab.votes, id, choice) }),
      addNote: (id, text) => {
        const note = { id: crypto.randomUUID(), author: lab.user, text, mine: true }
        return save({ notes: { ...lab.notes, [id]: [note, ...(lab.notes[id] ?? [])] } })
      },
      removeNote: (id, noteId) =>
        save({ notes: { ...lab.notes, [id]: lab.notes[id].filter((note) => note.id !== noteId) } }),
      // Returns the new batch number, or null when it could not be saved.
      addBatch: (details, handle) => {
        const author = cleanHandle(handle)
        const id = nextBatchId(flavors)
        const batch = { ...details, id, author, likes: 0, dislikes: 0, noteCount: 0, notes: [], mine: true }
        return save({ user: author, batches: [batch, ...lab.batches] }) ? id : null
      },
      updateBatch: (id, details) =>
        save({ batches: lab.batches.map((batch) => (batch.id === id ? { ...batch, ...details } : batch)) }),
      removeBatch: (id) => {
        const votes = { ...lab.votes }
        const notes = { ...lab.notes }
        delete votes[id]
        delete notes[id]
        return save({ votes, notes, batches: lab.batches.filter((batch) => batch.id !== id) })
      },
    }
  }, [lab])

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>
}

export default LabProvider
