import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

// Filters live on the home page. Elsewhere it waits for Enter, so a half-written mix is not lost.
const SearchBar = ({ className = '' }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const onHome = pathname === '/'
  const query = (onHome && params.get('q')) || ''
  const [text, setText] = useState(query)
  const sent = useRef(query)

  // Follow changes made elsewhere: the back button, or "Clear search".
  useEffect(() => {
    if (query !== sent.current) setText(query)
    sent.current = query
  }, [query])

  const search = (value) => {
    const next = new URLSearchParams(onHome ? params : undefined)
    if (value.trim()) next.set('q', value)
    else next.delete('q')
    sent.current = value.trim() ? value : ''
    navigate({ pathname: '/', search: next.toString() }, { replace: onHome })
  }

  const change = (value) => {
    setText(value)
    if (onHome) search(value)
  }

  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(event) => {
        event.preventDefault()
        search(text)
      }}
    >
      <input
        type="text"
        enterKeyHint="search"
        aria-label="Search flavors"
        value={text}
        onChange={(event) => change(event.target.value)}
        placeholder="Search flavors, e.g. 'pickle', 'garlic', '#402'..."
        className="input h-10 rounded-full py-0 pr-11 text-base sm:text-sm"
      />
      {text ? (
        <button type="button" onClick={() => change('')} aria-label="Clear search" className="absolute inset-y-0 right-1 flex w-10 items-center justify-center rounded-full hover:text-rust">
          <X className="h-4 w-4" />
        </button>
      ) : (
        <Search className="pointer-events-none absolute right-4 top-3 h-4 w-4" aria-hidden="true" />
      )}
    </form>
  )
}

export default SearchBar
