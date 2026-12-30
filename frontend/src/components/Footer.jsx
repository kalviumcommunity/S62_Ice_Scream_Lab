import { Link } from 'react-router-dom'

// The page itself melts into the footer.
const Footer = () => (
  <footer className="mt-14 overflow-hidden bg-rust text-cream">
    <svg width="100%" height="58" aria-hidden="true" className="relative -top-px block">
      <defs>
        <pattern id="drips" width="260" height="90" patternUnits="userSpaceOnUse">
          <path fill="#fef8f1" d="M0 0h260v14c-10 0-12 6-12 13 0 12-17 12-17 0 0-8-4-12-12-12s-11 7-11 18c0 21-20 21-20 0 0-12-4-17-14-17s-13 5-13 11c0 9-15 9-15 0 0-8-5-12-13-12-9 0-12 8-12 23 0 24-21 24-21 0 0-16-4-22-14-22s-12 5-12 13c0 11-16 11-16 0 0-9-5-15-14-15H0Z" />
        </pattern>
      </defs>
      <rect width="100%" height="58" fill="url(#drips)" />
    </svg>
    <div className="page flex flex-wrap items-end justify-between gap-6 pb-8 pt-4">
      <div>
        <p className="display text-2xl sm:text-3xl">Stay weird. Stay frozen.</p>
        <p className="mt-2 text-cream/85">Your votes, notes and batches are saved in this browser.</p>
      </div>
      <nav aria-label="Footer" className="on-dark flex gap-5 font-semibold">
        <Link to="/" className="underline-offset-4 hover:underline">Archive</Link>
        <Link to="/mix" className="underline-offset-4 hover:underline">Mix a flavor</Link>
        <Link to="/lab" className="underline-offset-4 hover:underline">My lab</Link>
      </nav>
    </div>
  </footer>
)

export default Footer
