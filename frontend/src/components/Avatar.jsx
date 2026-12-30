const SCOOPS = ['#f3a9ab', '#c5d49a', '#f6c04f', '#d79a55', '#dd7d9a', '#e0b878']

// The same handle always gets the same scoop.
const Avatar = ({ handle, className = '' }) => {
  const color = SCOOPS[[...handle].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % SCOOPS.length]
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-full border border-black/10 font-semibold uppercase text-ink ${className}`} style={{ background: color }}>
      {handle[0]}
    </span>
  )
}

export default Avatar
