import { useState } from 'react'
import * as M from 'motion/react-m'
import { MessageSquare, ThumbsDown, ThumbsUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLab } from '../lib/lab'
import RollingNumber from './RollingNumber'
import { SprinklePop } from './Sprinkles'

const CHOICES = [
  { choice: 'up', Icon: ThumbsUp, count: 'likes', verb: 'Like' },
  { choice: 'down', Icon: ThumbsDown, count: 'dislikes', verb: 'Dislike' },
]

const Reactions = ({ flavor, className = '' }) => {
  const { vote } = useLab()
  const [pops, setPops] = useState(0)

  const react = (choice) => {
    const isNewLike = choice === 'up' && flavor.vote !== 'up'
    if (vote(flavor.id, choice) && isNewLike) setPops(pops + 1)
  }

  return (
    <div className={`flex items-center gap-1.5 font-mono text-xs ${className}`}>
      {CHOICES.map(({ choice, Icon, count, verb }) => {
        const on = flavor.vote === choice
        return (
          <M.button
            whileTap={{ scale: 0.88 }}
            key={choice}
            type="button"
            aria-pressed={on}
            aria-label={`${verb} ${flavor.name}, ${flavor[count]} ${count}`}
            onClick={() => react(choice)}
            className={`relative inline-flex min-h-[2.1rem] items-center gap-1.5 rounded-full px-3 transition-colors ${on ? 'bg-rust text-white' : 'bg-shell hover:bg-blush'}`}
          >
            <Icon className="nod h-3.5 w-3.5" aria-hidden="true" />
            <RollingNumber value={flavor[count]} />
            {choice === 'up' && pops > 0 && <SprinklePop key={pops} />}
          </M.button>
        )
      })}
      <Link to={`/flavor/${flavor.id}#notes`} className="ml-auto inline-flex min-h-[2.1rem] items-center gap-1.5 rounded-full px-2 text-cocoa hover:text-rust">
        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
        {flavor.noteCount} {flavor.noteCount === 1 ? 'note' : 'notes'}
      </Link>
    </div>
  )
}

export default Reactions
