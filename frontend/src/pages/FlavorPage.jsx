import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as M from 'motion/react-m'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Field from '../components/Field'
import FlavorGrid from '../components/FlavorGrid'
import FlavorImage from '../components/FlavorImage'
import Reactions from '../components/Reactions'
import ScoreBadge from '../components/ScoreBadge'
import { SprinkleRain } from '../components/Sprinkles'
import TasteChart from '../components/TasteChart'
import { CATEGORIES } from '../data/flavors'
import { relatedFlavors } from '../lib/archive'
import { tasteFor } from '../lib/art'
import { toast } from '../lib/toast'
import { useLab } from '../lib/lab'
import { usePageTitle } from '../lib/usePageTitle'
import NotFoundPage from './NotFoundPage'

const Notes = ({ flavor }) => {
  const { user, addNote, removeNote } = useLab()
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const hidden = flavor.noteCount - flavor.notes.length

  const submit = (event) => {
    event.preventDefault()
    if (!text.trim()) return setError('Write something first.')
    if (!addNote(flavor.id, text.trim())) return setError('Your browser storage is full, so this note could not be saved.')
    setText('')
    setError('')
    toast('Note posted')
  }

  return (
    <section id="notes" aria-labelledby="notes-title" className="min-w-0">
      <h2 id="notes-title" className="display text-2xl">
        Tasting notes
      </h2>
      {user ? (
        <form onSubmit={submit} noValidate className="mt-4 space-y-3">
          <Field
            as="textarea"
            rows={3}
            maxLength={280}
            label={`Add a note as @${user}`}
            placeholder="How bad was it, really?"
            value={text}
            error={error}
            onChange={(event) => setText(event.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Post note
          </button>
        </form>
      ) : (
        <p className="mt-3 text-cocoa">
          <Link to="/login" state={{ from: `/flavor/${flavor.id}#notes` }} className="link">
            Log in
          </Link>{' '}
          to add your own.
        </p>
      )}
      {flavor.notes.length > 0 && (
        <ul className="mt-5 divide-y divide-line border-y border-line">
          <AnimatePresence initial={false}>
            {flavor.notes.map((note) => (
              <M.li
                key={note.id}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4 py-3.5">
                  <div className="min-w-0">
                    <p className="meta">@{note.author}</p>
                    <p className="mt-0.5 break-words">{note.text}</p>
                  </div>
                  {note.mine && (
                    <button
                      type="button"
                      onClick={() => removeNote(flavor.id, note.id)}
                      aria-label="Delete your note"
                      className="rounded-full p-2 text-cocoa hover:bg-blush hover:text-rust"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </M.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
      {hidden > 0 && (
        <p className="meta mt-3">
          Showing {flavor.notes.length} of {flavor.noteCount} notes
        </p>
      )}
    </section>
  )
}

const OwnerActions = ({ flavor }) => {
  const { removeBatch } = useLab()
  const navigate = useNavigate()
  const [asking, setAsking] = useState(false)

  if (asking) {
    return (
      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl bg-blush p-3">
        <p className="mr-auto font-semibold">Delete this batch for good?</p>
        <button type="button" autoFocus onClick={() => setAsking(false)} className="btn btn-secondary">
          Keep it
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            if (!removeBatch(flavor.id)) return
            toast('Batch deleted')
            navigate('/lab', { replace: true })
          }}
        >
          Delete
        </button>
      </div>
    )
  }
  return (
    <div className="mt-5 flex gap-2">
      <Link to={`/flavor/${flavor.id}/edit`} className="btn btn-secondary">
        <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
      </Link>
      <button type="button" onClick={() => setAsking(true)} className="btn btn-secondary">
        <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
      </button>
    </div>
  )
}

const FlavorPage = () => {
  const { id } = useParams()
  const { flavors } = useLab()
  const { state } = useLocation()
  const flavor = flavors.find((item) => String(item.id) === id)
  usePageTitle(flavor?.name)

  if (!flavor) return <NotFoundPage />

  const related = relatedFlavors(flavors, flavor)

  return (
    <>
      {state?.fresh && <SprinkleRain />}
      <Link to="/" className="inline-flex items-center gap-1.5 font-semibold text-cocoa hover:text-rust">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All batches
      </Link>
      <article className="panel mt-4 grid overflow-hidden md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[24rem]">
          <M.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}>
            <FlavorImage flavor={flavor} live className="h-full w-full" />
          </M.div>
        </div>
        <div className="min-w-0 p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="meta truncate">
              BATCH #{flavor.id} ·{' '}
              <Link to={`/maker/${flavor.author}`} className="hover:text-rust hover:underline">
                @{flavor.author}
              </Link>
            </p>
            <ScoreBadge score={flavor.score} />
          </div>
          <h1 className="display mt-2 break-words text-[1.7rem] sm:text-[2rem]">{flavor.name}</h1>
          <p className="mt-3 break-words text-cocoa">{flavor.description}</p>
          <h2 className="mt-5 font-semibold">What went in</h2>
          <ul className="mt-1.5 list-inside list-disc text-cocoa marker:text-rust">
            {flavor.ingredients.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-cocoa">
            Shelved under{' '}
            {CATEGORIES.filter(({ id: shelf }) => flavor.categories.includes(shelf))
              .map(({ label }) => label)
              .join(', ')}
          </p>
          <Reactions flavor={flavor} className="mt-5 border-t border-line pt-4" />
          {flavor.mine && <OwnerActions flavor={flavor} />}
        </div>
      </article>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_20.8rem]">
        <Notes flavor={flavor} />
        <aside className="panel order-first p-5 lg:order-none">
          <h2 className="display text-xl">Taste report</h2>
          <TasteChart taste={tasteFor(flavor)} className="mt-3" />
          {flavor.pairing && (
            <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
              <div>
                <dt className="font-semibold">Serve with</dt>
                <dd className="text-cocoa">{flavor.pairing}</dd>
              </div>
              <div>
                <dt className="font-semibold">Known side effects</dt>
                <dd className="text-cocoa">{flavor.sideEffect}</dd>
              </div>
            </dl>
          )}
        </aside>
      </div>
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="display mb-4 text-2xl">Equally questionable</h2>
          <FlavorGrid flavors={related} className="sm:grid-cols-2 lg:grid-cols-3" />
        </section>
      )}
    </>
  )
}

export default FlavorPage
