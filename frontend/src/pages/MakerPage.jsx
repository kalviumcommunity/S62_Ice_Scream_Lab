import * as M from 'motion/react-m'
import { LogOut } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import FlavorGrid from '../components/FlavorGrid'
import { useLab } from '../lib/lab'
import { usePageTitle } from '../lib/usePageTitle'
import NotFoundPage from './NotFoundPage'

const Stat = ({ value, label, index }) => (
  <M.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + index * 0.07 }}>
    <dd className="font-display text-2xl">{value}</dd>
    <dt className="meta">{label}</dt>
  </M.div>
)

const Shelf = ({ title, flavors, children }) => (
  <section className="mt-9">
    <h2 className="display mb-4 text-2xl">{title}</h2>
    {flavors.length ? (
      <FlavorGrid flavors={flavors} className="sm:grid-cols-2 lg:grid-cols-3" />
    ) : (
      <div className="rounded-2xl border border-dashed border-line px-6 py-10 text-center text-cocoa">{children}</div>
    )}
  </section>
)

// Anyone's page at /maker/:handle, and your own at /lab with the flavors you liked.
const MakerPage = ({ own = false }) => {
  const params = useParams()
  const { flavors, user, logout } = useLab()
  const handle = own ? user : params.handle.toLowerCase()
  usePageTitle(own ? 'My lab' : `@${handle}`)

  if (own && !user) return <Navigate to="/login" state={{ from: '/lab' }} replace />
  if (!own && handle === user) return <Navigate to="/lab" replace />

  // Your batches stay yours even if you come back under another handle.
  const batches = flavors.filter((flavor) => (own ? flavor.mine : flavor.author === handle))
  if (!own && !batches.length) return <NotFoundPage />

  const likes = batches.reduce((sum, flavor) => sum + flavor.likes, 0)
  const scores = batches.map((flavor) => flavor.score).filter((score) => score !== null)
  const average = scores.length ? `${Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)}%` : 'None yet'

  return (
    <>
      <section className="panel flex flex-wrap items-center gap-x-10 gap-y-5 p-5 sm:p-7">
        <div className="flex min-w-0 items-center gap-4">
          <M.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
            <Avatar handle={handle} className="h-16 w-16 text-2xl" />
          </M.div>
          <div className="min-w-0">
            <p className="meta">{own ? 'MY LAB' : 'FLAVOR MAKER'}</p>
            <h1 className="display break-all text-2xl sm:text-3xl">@{handle}</h1>
          </div>
        </div>
        <dl className="flex flex-wrap gap-x-8 gap-y-3 sm:ml-auto">
          <Stat index={0} value={batches.length} label={batches.length === 1 ? 'batch' : 'batches'} />
          <Stat index={1} value={likes} label="likes" />
          <Stat index={2} value={average} label="average score" />
        </dl>
        {own && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" /> Log out
          </button>
        )}
      </section>

      <Shelf title={own ? 'Your batches' : 'Batches'} flavors={batches}>
        <p>Nothing in your freezer yet.</p>
        <Link to="/mix" className="btn btn-primary mt-4">
          Mix your first flavor
        </Link>
      </Shelf>
      {own && (
        <Shelf title="Flavors you liked" flavors={flavors.filter((flavor) => flavor.vote === 'up')}>
          <p>Give a flavor a thumbs up and it will wait for you here.</p>
        </Shelf>
      )}
    </>
  )
}

export default MakerPage
