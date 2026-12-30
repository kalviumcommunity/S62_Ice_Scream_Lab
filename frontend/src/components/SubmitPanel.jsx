import { Microscope, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

const SubmitPanel = () => (
  <section className="rounded-2xl border border-blush-line bg-blush p-5 [&_svg.lens]:hover:-rotate-12">
    <h2 className="flex items-center gap-2.5 text-lg font-semibold">
      <Microscope className="lens h-5 w-5 text-rust transition-transform duration-300" aria-hidden="true" /> Got a worse idea?
    </h2>
    <p className="mt-2 text-sm leading-relaxed text-cocoa">
      Combine any dairy base with questionable pantry items and let the internet judge your culinary bravery.
    </p>
    <Link to="/mix" className="btn btn-primary mt-3.5 w-full">
      <Plus className="h-4 w-4" aria-hidden="true" /> Submit a Concoction
    </Link>
  </section>
)

export default SubmitPanel
