import { useId } from 'react'

// A labelled input or textarea with its hint and error wired up for screen readers.
const Field = ({ as: Input = 'input', label, hint, error, className = '', ...props }) => {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <Input
        id={id}
        className={`input ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-help` : undefined}
        {...props}
      />
      {(error || hint) && (
        <p id={`${id}-help`} className={`mt-1.5 text-sm ${error ? 'text-rose-ink' : 'text-cocoa'}`}>{error || hint}</p>
      )}
    </div>
  )
}

export default Field
