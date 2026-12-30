import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

// Tasting notes drifting past. It pauses on hover, on keyboard focus and with the button.
const NotesTicker = ({ flavors }) => {
  const [paused, setPaused] = useState(false)
  const notes = flavors.filter((flavor) => flavor.notes.length && !flavor.mine).slice(0, 10).map((flavor) => ({ flavor, note: flavor.notes[flavor.notes.length - 1] }))

  return (
    <section aria-labelledby="ticker-title" className="mt-12">
      <div className="flex items-center justify-between gap-4">
        <h2 id="ticker-title" className="display text-2xl">Overheard at the freezer</h2>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play moving notes' : 'Pause moving notes'} className="ticker-toggle rounded-full p-2.5 text-cocoa hover:bg-blush hover:text-rust">
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      <div className="ticker mt-4" data-paused={paused}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} className={`flex shrink-0 gap-4 pr-4 ${copy ? 'ticker-copy' : ''}`}>
            {notes.map(({ flavor, note }) => (
              <li key={flavor.id} className="panel w-72 shrink-0">
                <Link to={`/flavor/${flavor.id}`} tabIndex={copy ? -1 : undefined} className="flex h-full flex-col justify-between gap-3 rounded-2xl p-4 hover:text-rust">
                  <span className="leading-snug">“{note.text}”</span>
                  <span className="meta">@{note.author} on #{flavor.id}</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}

export default NotesTicker
