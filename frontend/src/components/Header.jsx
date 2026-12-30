import { FlaskConical, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLab } from '../lib/lab'
import Avatar from './Avatar'
import Logo from './Logo'
import SearchBar from './SearchBar'

const Header = () => {
  const { user, logout } = useLab()

  return (
    <header className="z-40 border-b border-line bg-cream md:sticky md:top-0">
      <div className="page flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3">
        <Logo />
        <SearchBar className="order-last w-full md:order-none md:max-w-sm md:flex-1" />
        <nav className="flex items-center gap-2" aria-label="Main">
          {user ? (
            <>
              <Link to="/lab" className="flex items-center gap-2 rounded-full hover:text-rust" aria-label={`My lab, @${user}`}>
                <Avatar handle={user} className="h-9 w-9" />
                <span className="hidden font-mono text-xs lg:block">@{user.length > 12 ? `${user.slice(0, 11)}…` : user}</span>
              </Link>
              <button type="button" onClick={logout} className="btn btn-secondary hidden px-3 sm:inline-flex" aria-label={`Log out @${user}`} title="Log out">
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-secondary px-4 sm:px-5">Log In</Link>
          )}
          <Link to="/mix" className="btn btn-primary px-3 sm:px-5" aria-label="Mix a Flavor">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Mix a Flavor</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
