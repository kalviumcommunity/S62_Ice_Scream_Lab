import { Link } from 'react-router-dom'
import ScoopArt from '../components/ScoopArt'
import { usePageTitle } from '../lib/usePageTitle'

const NotFoundPage = () => {
  usePageTitle('Not found')
  return (
    <section className="mx-auto max-w-md py-8 text-center">
      <ScoopArt
        live
        art={{ base: '#f3a9ab', vessel: 'cone', sauce: '#6b4030', toppings: [{ kind: 'crumb', color: '#fbeecb' }] }}
        label="A lonely ice cream cone"
        className="w-full rounded-2xl"
      />
      <h1 className="display mt-6 text-3xl">This batch melted</h1>
      <p className="mt-2 text-cocoa">The page does not exist, or its maker deleted it.</p>
      <Link to="/" className="btn btn-primary mt-5">
        Back to the archive
      </Link>
    </section>
  )
}

export default NotFoundPage
