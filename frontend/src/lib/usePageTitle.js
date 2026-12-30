import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Ice Scream Lab` : 'Ice Scream Lab'
  }, [title])
}
