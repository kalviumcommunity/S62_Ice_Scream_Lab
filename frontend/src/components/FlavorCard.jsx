import { Link } from 'react-router-dom'
import FlavorImage from './FlavorImage'
import Reactions from './Reactions'
import ScoreBadge from './ScoreBadge'
import Tilt from './Tilt'

const FlavorCard = ({ flavor }) => (
  <Tilt className="h-full">
    <article className="panel group flex h-full flex-col p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#cfaea2] hover:shadow-[0_14px_30px_-18px_rgba(143,36,9,0.45)]">
      <div className="flex items-center justify-between gap-3">
        <p className="meta truncate">BATCH #{flavor.id} · <Link to={`/maker/${flavor.author}`} className="hover:text-rust hover:underline">@{flavor.author}</Link></p>
        <ScoreBadge score={flavor.score} />
      </div>
      <h2 className="mt-1 break-words text-lg font-semibold leading-snug">
        <Link to={`/flavor/${flavor.id}`} className="hover:text-rust">{flavor.name}</Link>
      </h2>
      <Link to={`/flavor/${flavor.id}`} tabIndex={-1} aria-hidden="true" className="mt-3 block aspect-[16/9] overflow-hidden rounded-xl">
        <FlavorImage flavor={flavor} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <p className="mb-4 mt-3.5 line-clamp-4 break-words text-sm leading-relaxed text-cocoa">{flavor.description}</p>
      <Reactions flavor={flavor} className="mt-auto border-t border-line pt-3" />
    </article>
  </Tilt>
)

export default FlavorCard
