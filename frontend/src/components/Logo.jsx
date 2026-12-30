import { Link } from 'react-router-dom'

const Logo = () => (
  <Link to="/" className="group flex shrink-0 items-center gap-2" aria-label="Ice Scream Lab, home">
    <img src="/scoop.svg" alt="" width="36" height="36" className="transition-transform duration-500 group-hover:rotate-[360deg]" />
    <span>
      <span className="block font-display text-[1.05rem] leading-none">Ice Scream Lab</span>
      <span className="mt-1 block font-mono text-[0.62rem] uppercase leading-none tracking-wide text-cocoa">
        Experimental scoop archive
      </span>
    </span>
  </Link>
)

export default Logo
