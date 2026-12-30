import { useState } from 'react'
import { Dices, ImagePlus, X } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Field from '../components/Field'
import FlavorImage from '../components/FlavorImage'
import TasteChart from '../components/TasteChart'
import { BASES, CATEGORIES, MAX_MIXINS, PANTRY, STARTER_FLAVORS, VESSELS } from '../data/flavors'
import { handleProblem, mixProblems, takenHandles } from '../lib/archive'
import { tasteFor } from '../lib/art'
import { toast } from '../lib/toast'
import { useLab } from '../lib/lab'
import { preparePhoto } from '../lib/photo'
import { usePageTitle } from '../lib/usePageTitle'
import NotFoundPage from './NotFoundPage'

const pickRandom = (list, count) => [...list].sort(() => Math.random() - 0.5).slice(0, count)

const Choices = ({ legend, hint, error, children }) => (
  <fieldset>
    <legend className="label">{legend}</legend>
    <div className="flex flex-wrap gap-2">{children}</div>
    {(error || hint) && <p className={`mt-1.5 text-sm ${error ? 'text-rose-ink' : 'text-cocoa'}`}>{error || hint}</p>}
  </fieldset>
)

const Chip = ({ on, color, children, ...props }) => (
  <button type="button" aria-pressed={on} className={`chip ${on ? 'chip-on' : ''}`} {...props}>
    {color && <span className="h-3 w-3 rounded-full border border-black/15" style={{ background: color }} />}
    {children}
  </button>
)

const MixForm = ({ existing }) => {
  const { user, addBatch, updateBatch } = useLab()
  const navigate = useNavigate()
  const [mix, setMix] = useState(() => ({
    name: existing?.name ?? '',
    base: existing?.ingredients[0] ?? BASES[0].name,
    vessel: existing?.vessel ?? 'bowl',
    mixins: existing?.ingredients.slice(1) ?? [],
    category: existing?.categories[0] ?? '',
    description: existing?.description ?? '',
    image: existing?.image ?? null,
  }))
  const [handle, setHandle] = useState(user ?? '')
  const [errors, setErrors] = useState({})

  const change = (changes) => {
    setMix((current) => ({ ...current, ...changes }))
    setErrors((current) => {
      const next = { ...current }
      Object.keys(changes).forEach((key) => delete next[key])
      return next
    })
  }

  const toggleMixin = (name) => change({ mixins: mix.mixins.includes(name) ? mix.mixins.filter((item) => item !== name) : [...mix.mixins, name] })

  const surprise = () => {
    const [base] = pickRandom(BASES, 1)
    const mixins = pickRandom(PANTRY, 2).map((item) => item.name)
    const [vessel] = pickRandom(VESSELS, 1)
    change({ base: base.name, vessel: vessel.id, mixins, name: `${mixins[0]} & ${base.name}` })
  }

  const choosePhoto = async (event) => {
    const [file] = event.target.files
    event.target.value = ''
    if (!file) return
    try {
      change({ image: await preparePhoto(file) })
    } catch {
      setErrors((current) => ({ ...current, image: 'That file could not be read as a photo. Try a JPG or PNG.' }))
    }
  }

  const submit = (event) => {
    event.preventDefault()
    const problems = mixProblems(mix)
    const author = user ?? handle
    const handleError = !user && !existing && handleProblem(author, takenHandles(STARTER_FLAVORS))
    if (handleError) problems.handle = handleError
    setErrors(problems)
    if (Object.keys(problems).length) {
      const form = event.currentTarget
      requestAnimationFrame(() => {
        const first = form.querySelector('[aria-invalid="true"], .text-rose-ink')
        first?.scrollIntoView({ block: 'center' })
        first?.focus({ preventScroll: true })
      })
      return
    }
    const details = {
      name: mix.name.trim(),
      description: mix.description.trim(),
      categories: [mix.category],
      ingredients: [mix.base, ...mix.mixins],
      image: mix.image,
      vessel: mix.vessel,
    }
    const id = existing ? updateBatch(existing.id, details) && existing.id : addBatch(details, author)
    if (id) {
      toast(existing ? 'Changes saved' : `Batch #${id} is in the archive`)
      navigate(`/flavor/${id}`, { replace: true, state: { fresh: !existing } })
    } else setErrors({ form: 'Your browser storage is full. Remove the photo, or delete an old batch, and try again.' })
  }

  const preview = { ...mix, ingredients: [mix.base, ...mix.mixins] }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-3xl sm:text-4xl">{existing ? 'Adjust the formula' : 'Mix a flavor'}</h1>
          <p className="mt-1 text-cocoa">One base, up to {MAX_MIXINS} regrets.</p>
        </div>
        <button type="button" onClick={surprise} className="btn btn-secondary">
          <Dices className="h-4 w-4" aria-hidden="true" /> Surprise me
        </button>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={submit} noValidate className="panel order-last space-y-6 p-5 sm:p-7 lg:order-none">
          <Choices legend="Dairy base">
            {BASES.map(({ name, color }) => (
              <Chip key={name} color={color} on={mix.base === name} onClick={() => change({ base: name })}>
                {name}
              </Chip>
            ))}
          </Choices>
          <Choices legend="Questionable pantry items" error={errors.mixins} hint={`${mix.mixins.length} of ${MAX_MIXINS} chosen`}>
            {PANTRY.map(({ name, color }) => {
              const on = mix.mixins.includes(name)
              return (
                <Chip key={name} color={color} on={on} disabled={!on && mix.mixins.length >= MAX_MIXINS} onClick={() => toggleMixin(name)}>
                  {name}
                </Chip>
              )
            })}
          </Choices>
          <Choices legend="Serve it in" hint={mix.image ? 'Your photo is used instead of the drawing.' : undefined}>
            {VESSELS.map(({ id, label }) => (
              <Chip key={id} on={mix.vessel === id} onClick={() => change({ vessel: id })}>
                {label}
              </Chip>
            ))}
          </Choices>
          <Field
            label="Batch name"
            maxLength={60}
            value={mix.name}
            error={errors.name}
            onChange={(event) => change({ name: event.target.value })}
            placeholder="Kimchi & Sweet Cream"
          />
          <Field
            as="textarea"
            rows={3}
            maxLength={240}
            label="What does it taste like?"
            value={mix.description}
            error={errors.description}
            onChange={(event) => change({ description: event.target.value })}
            placeholder="Starts like dessert, ends like a dare."
          />
          <Choices legend="Shelf" error={errors.category}>
            {CATEGORIES.map(({ id, label }) => (
              <Chip key={id} on={mix.category === id} onClick={() => change({ category: id })}>
                {label}
              </Chip>
            ))}
          </Choices>
          {!existing && !user && (
            <Field
              label="Your handle"
              hint="Goes on the batch and logs you in."
              value={handle}
              error={errors.handle}
              onChange={(event) => setHandle(event.target.value)}
              placeholder="chef_chaos"
              autoCapitalize="none"
              spellCheck={false}
            />
          )}
          {errors.form && (
            <p role="alert" className="rounded-xl bg-rose px-4 py-3 text-rose-ink">
              {errors.form}
            </p>
          )}
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            {existing ? 'Save changes' : 'Submit to the archive'}
          </button>
        </form>

        <div className="panel overflow-hidden lg:sticky lg:top-24">
          <FlavorImage flavor={preview} live className="aspect-[16/9] w-full" />
          <div className="p-5">
            <p className="break-words text-lg font-semibold leading-snug" aria-live="polite">
              {mix.name || 'Unnamed batch'}
            </p>
            <p className="mt-0.5 text-sm text-cocoa">{preview.ingredients.join(', ')}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <label className="btn btn-secondary cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-rust">
                <ImagePlus className="h-4 w-4" aria-hidden="true" /> {mix.image ? 'Change photo' : 'Use a photo'}
                <input type="file" accept="image/*" onChange={choosePhoto} className="sr-only" />
              </label>
              {mix.image && (
                <button type="button" onClick={() => change({ image: null })} className="btn btn-secondary">
                  <X className="h-4 w-4" aria-hidden="true" /> Remove
                </button>
              )}
            </div>
            <TasteChart taste={tasteFor(preview)} className="mt-5 border-t border-line pt-4" />
            {errors.image && (
              <p role="alert" className="mt-2 text-sm text-rose-ink">
                {errors.image}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

const MixPage = () => {
  const { id } = useParams()
  const { flavors } = useLab()
  usePageTitle(id ? 'Edit batch' : 'Mix a flavor')
  if (!id) return <MixForm />
  const existing = flavors.find((flavor) => flavor.mine && String(flavor.id) === id)
  return existing ? <MixForm existing={existing} /> : <NotFoundPage />
}

export default MixPage
