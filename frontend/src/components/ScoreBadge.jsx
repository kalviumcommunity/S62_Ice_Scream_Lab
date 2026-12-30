import RollingNumber from './RollingNumber'

const ScoreBadge = ({ score }) => {
  const tone = score === null ? 'bg-shell text-cocoa' : score >= 50 ? 'bg-lime text-lime-ink' : 'bg-rose text-rose-ink'
  return (
    <span className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs transition-colors ${tone}`}>
      {score === null ? 'NEW' : <><RollingNumber value={score} />%<span className="sr-only"> scoop score</span></>}
    </span>
  )
}

export default ScoreBadge
