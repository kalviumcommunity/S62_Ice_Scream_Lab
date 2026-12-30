// Pure helpers for the flavor archive. No React and no browser APIs, so they are easy to test.

export const emptyLab = { user: null, votes: {}, notes: {}, batches: [] }

export function scoreOf({ likes, dislikes }) {
  const total = likes + dislikes
  return total === 0 ? null : Math.round((likes / total) * 100)
}

// Combines the starting archive with what this visitor voted, wrote and mixed.
export function buildArchive(starters, { votes, notes, batches }) {
  return [...batches, ...starters].map((flavor) => {
    const vote = votes[flavor.id] ?? null
    const added = notes[flavor.id] ?? []
    const counted = {
      ...flavor,
      vote,
      likes: flavor.likes + (vote === 'up' ? 1 : 0),
      dislikes: flavor.dislikes + (vote === 'down' ? 1 : 0),
      noteCount: flavor.noteCount + added.length,
      notes: [...added, ...flavor.notes],
    }
    return { ...counted, score: scoreOf(counted) }
  })
}

export function searchFlavors(flavors, { query = '', category = '' }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return flavors.filter((flavor) => {
    if (category && !flavor.categories.includes(category)) return false
    const text = [flavor.name, `#${flavor.id}`, `@${flavor.author}`, flavor.description, ...flavor.ingredients]
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  })
}

export const SORTS = [
  { id: '', label: 'Lab picks' },
  { id: 'liked', label: 'Most liked' },
  { id: 'score', label: 'Highest score' },
  { id: 'cursed', label: 'Most cursed' },
  { id: 'newest', label: 'Newest batch' },
]

// Batches nobody voted on go last when sorting by score, in either direction.
export function sortFlavors(flavors, sort) {
  const by = {
    liked: (a, b) => b.likes - a.likes,
    score: (a, b) => (b.score ?? -1) - (a.score ?? -1),
    cursed: (a, b) => (a.score ?? 101) - (b.score ?? 101),
    newest: (a, b) => b.id - a.id,
  }[sort]
  return by ? [...flavors].sort(by) : flavors
}

export const TASTES = ['Sweet', 'Salty', 'Sour', 'Heat', 'Funk']

// Adds up what each ingredient brings, with 5 as the ceiling.
export function blendTaste(tastes) {
  return TASTES.map((_, axis) => Math.min(5, tastes.reduce((sum, taste) => sum + taste[axis], 0)))
}

// Everything that does not belong in ice cream counts. Sweetness calms it down a little.
export function chaosOf([sweet, salty, sour, heat, funk]) {
  const level = Math.round(((salty + sour + heat * 1.2 + funk * 1.3 - sweet * 0.4) / 20) * 100)
  const percent = Math.min(100, Math.max(4, level))
  const label =
    percent < 20 ? 'Suspiciously normal' : percent < 45 ? 'Mildly concerning' : percent < 70 ? 'Properly unhinged' : 'Call someone'
  return { percent, label }
}

export function relatedFlavors(flavors, flavor, count = 3) {
  const shared = (other) => other.categories.filter((id) => flavor.categories.includes(id)).length
  return flavors
    .filter((other) => other.id !== flavor.id && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a) || b.likes - a.likes)
    .slice(0, count)
}

export function topFlavors(flavors, count = 4) {
  return [...flavors].sort((a, b) => b.likes - a.likes).slice(0, count)
}

export function nextBatchId(flavors) {
  return Math.max(...flavors.map((flavor) => flavor.id)) + 1
}

// Choosing the same vote twice takes it back.
export function toggleVote(votes, id, choice) {
  const next = { ...votes }
  if (next[id] === choice) delete next[id]
  else next[id] = choice
  return next
}

export const cleanHandle = (value) => value.trim().replace(/^@+/, '').toLowerCase()

// Handles that already signed a starting batch or note.
export const takenHandles = (starters) => starters.flatMap((flavor) => [flavor.author, ...flavor.notes.map((note) => note.author)])

export function handleProblem(value, taken = []) {
  const handle = cleanHandle(value)
  if (!handle) return 'Choose a handle so people know who to blame.'
  if (!/^[a-z0-9_]{3,20}$/.test(handle)) return 'Use 3 to 20 letters, numbers or underscores.'
  if (taken.includes(handle)) return `@${handle} already works here. Try another handle.`
  return ''
}

export function mixProblems({ name, category, mixins, description }) {
  const problems = {}
  if (name.trim().length < 3) problems.name = 'Give your batch a name of at least 3 characters.'
  if (!mixins.length) problems.mixins = 'Pick at least one questionable ingredient.'
  if (!category) problems.category = 'Choose the shelf it belongs on.'
  if (description.trim().length < 15) problems.description = 'Describe the taste in at least 15 characters.'
  return problems
}
