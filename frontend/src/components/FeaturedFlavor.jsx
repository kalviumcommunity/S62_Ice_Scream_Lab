import * as M from 'motion/react-m'
import { Award } from 'lucide-react'
import { Link } from 'react-router-dom'
import FlavorImage from './FlavorImage'
import Reactions from './Reactions'
import RollingNumber from './RollingNumber'

const rise = { hidden: { y: 22, opacity: 0 }, shown: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } } }

const FeaturedFlavor = ({ flavor }) => (
  <section aria-label="Flavor of the week" className="panel grid overflow-hidden md:grid-cols-[1.4fr_1fr]">
    <M.div className="p-5 sm:p-7" initial="hidden" animate="shown" variants={{ shown: { transition: { staggerChildren: 0.06 } } }}>
      <M.div variants={rise} className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 font-mono text-xs uppercase text-lime-ink">
          <Award className="h-3.5 w-3.5" aria-hidden="true" /> Flavor of the week
        </span>
        <span className="meta">BATCH #{flavor.id} · <Link to={`/maker/${flavor.author}`} className="hover:text-rust hover:underline">@{flavor.author}</Link></span>
      </M.div>
      <h1 className="display mt-3 max-w-[15em] text-[1.75rem] sm:text-[2.35rem]">
        <Link to={`/flavor/${flavor.id}`} className="hover:text-rust">
          {flavor.name.split(' ').map((word, index) => (
            <span key={index}><M.span variants={rise} className="inline-block">{word}</M.span> </span>
          ))}
        </Link>
      </h1>
      <M.p variants={rise} className="mt-2 max-w-[34rem] text-cocoa">{flavor.description}</M.p>
      <M.div variants={rise} className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <Reactions flavor={flavor} />
        <p className="font-mono text-xs uppercase text-lime-ink"><RollingNumber value={flavor.score} />% scoop score</p>
      </M.div>
    </M.div>
    <Link to={`/flavor/${flavor.id}`} tabIndex={-1} aria-hidden="true" className="relative order-first aspect-[16/10] overflow-hidden md:order-none md:aspect-auto">
      <M.div className="absolute inset-0" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.2, 0.7, 0.2, 1] }}>
        <FlavorImage flavor={flavor} className="h-full w-full" />
      </M.div>
    </Link>
  </section>
)

export default FeaturedFlavor
