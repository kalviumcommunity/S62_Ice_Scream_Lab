import * as M from 'motion/react-m'
import { ChartNoAxesColumn, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { topFlavors } from '../lib/archive'

const ChaosBoard = ({ flavors }) => {
  const top = topFlavors(flavors)
  return (
    <section aria-labelledby="chaos-board" className="panel p-5">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div>
          <h2 id="chaos-board" className="display text-[1.4rem]">
            Chaos Board
          </h2>
          <p className="text-sm text-cocoa">Most-voted batches this week</p>
        </div>
        <ChartNoAxesColumn className="h-5 w-5 text-rust" aria-hidden="true" />
      </div>
      <ol className="mt-3.5 space-y-2">
        {top.map((flavor, index) => (
          <M.li
            key={flavor.id}
            layout="position"
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15 + index * 0.07, layout: { delay: 0 } }}
          >
            <Link
              to={`/flavor/${flavor.id}`}
              className="group relative flex items-center overflow-hidden gap-2 rounded-xl bg-shell px-3.5 py-3 transition-colors hover:bg-blush"
            >
              <span className="font-mono text-xs text-rust">#{index + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold leading-snug">{flavor.shortName || flavor.name}</span>
                <span className="meta block">
                  {flavor.likes} likes · {flavor.score}% score
                </span>
              </span>
              <M.span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-rust/70"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: flavor.likes / top[0].likes }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.07, ease: 'easeOut' }}
              />
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </M.li>
        ))}
      </ol>
    </section>
  )
}

export default ChaosBoard
