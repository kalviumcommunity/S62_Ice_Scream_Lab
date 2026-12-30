import { artFor } from '../lib/art'
import ScoopArt from './ScoopArt'

const FlavorImage = ({ flavor, live, className = '' }) =>
  flavor.image ? (
    <img src={flavor.image} alt={flavor.imageAlt || flavor.name} className={`object-cover ${className}`} />
  ) : (
    <ScoopArt art={artFor(flavor)} live={live} label={`Illustration of ${flavor.name || 'your mix'}`} className={className} />
  )

export default FlavorImage
