import { useState } from 'react'
import * as M from 'motion/react-m'
import { Dices } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ChaosBoard from '../components/ChaosBoard'
import DareDialog from '../components/DareDialog'
import FeaturedFlavor from '../components/FeaturedFlavor'
import FlavorGrid from '../components/FlavorGrid'
import NotesTicker from '../components/NotesTicker'
import SubmitPanel from '../components/SubmitPanel'
import { CATEGORIES, FEATURED_ID } from '../data/flavors'
import { searchFlavors, sortFlavors, SORTS } from '../lib/archive'
import { useLab } from '../lib/lab'
import { usePageTitle } from '../lib/usePageTitle'

const PAGE_SIZE = 8

const HomePage = () => {
  usePageTitle()
  const { flavors } = useLab()
  const [params, setParams] = useSearchParams()
  const [daring, setDaring] = useState(false)
  const query = (params.get('q') ?? '').trim()
  const category = CATEGORIES.some(({ id }) => id === params.get('shelf')) ? params.get('shelf') : ''
  const sort = SORTS.some(({ id }) => id === params.get('sort')) ? params.get('sort') : ''

  // How many cards are open belongs to one view, so a new filter starts short again.
  const view = `${query}|${category}|${sort}`
  const [opened, setOpened] = useState({ view, count: PAGE_SIZE })
  const limit = opened.view === view ? opened.count : PAGE_SIZE

  // The featured batch sits on top, so it only joins the grid when someone searches.
  const matches = sortFlavors(
    searchFlavors(flavors, { query, category }).filter((flavor) => query || flavor.id !== FEATURED_ID),
    sort,
  )
  const shown = matches.slice(0, limit)

  const setParam = (name, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: true })
  }

  return (
    <>
      {query ? (
        <h1 className="display break-words text-2xl sm:text-3xl">Results for “{query}”</h1>
      ) : (
        <FeaturedFlavor flavor={flavors.find((flavor) => flavor.id === FEATURED_ID)} />
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by shelf">
          {[{ id: '', label: 'All Batches' }, ...CATEGORIES].map(({ id, label }) => {
            const on = category === id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => setParam('shelf', id)}
                className={`chip relative ${on ? 'border-rust text-white' : ''}`}
              >
                {on && (
                  <M.span layoutId="shelf" className="absolute -inset-px rounded-full bg-rust" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{label}</span>
              </button>
            )
          })}
        </div>
        <p className="meta uppercase" role="status">
          Showing {shown.length} {shown.length < matches.length && `of ${matches.length} `}
          {matches.length === 1 ? 'specimen' : 'specimens'}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm text-cocoa">
          Sort by
          <select value={sort} onChange={(event) => setParam('sort', event.target.value)} className="chip cursor-pointer text-ink">
            {SORTS.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => setDaring(true)} className="chip group">
          <Dices className="h-4 w-4 text-rust transition-transform duration-500 group-hover:rotate-180" aria-hidden="true" /> Dare me
        </button>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_20.8rem] lg:gap-7">
        {matches.length ? (
          <div className="min-w-0">
            <FlavorGrid flavors={shown} />
            {shown.length < matches.length && (
              <div className="mt-6 text-center">
                <button type="button" onClick={() => setOpened({ view, count: limit + PAGE_SIZE })} className="btn btn-secondary">
                  Dig deeper into the freezer
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
            <h2 className="text-lg font-semibold">Nobody has been brave enough yet</h2>
            <p className="mt-1 text-cocoa">No batch matches that. Try another word or shelf.</p>
            <button type="button" onClick={() => setParams({}, { replace: true })} className="btn btn-secondary mt-4">
              Show all batches
            </button>
          </div>
        )}
        <aside className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-1 [@media(min-width:1024px)_and_(min-height:780px)]:sticky [@media(min-width:1024px)_and_(min-height:780px)]:top-24">
          <ChaosBoard flavors={flavors} />
          <SubmitPanel />
        </aside>
      </div>

      {!query && <NotesTicker flavors={flavors} />}
      {daring && <DareDialog flavors={flavors} onClose={() => setDaring(false)} />}
    </>
  )
}

export default HomePage
