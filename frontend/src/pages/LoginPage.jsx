import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import Field from '../components/Field'
import { STARTER_FLAVORS } from '../data/flavors'
import { handleProblem, takenHandles } from '../lib/archive'
import { useLab } from '../lib/lab'
import { usePageTitle } from '../lib/usePageTitle'

const LoginPage = () => {
  usePageTitle('Log in')
  const { user, login } = useLab()
  const { state } = useLocation()
  const [handle, setHandle] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to={state?.from || '/lab'} replace />

  const submit = (event) => {
    event.preventDefault()
    const problem = handleProblem(handle, takenHandles(STARTER_FLAVORS))
    if (problem) return setError(problem)
    if (!login(handle)) setError('Your browser is blocking storage, so the lab cannot remember you.')
  }

  return (
    <section className="panel mx-auto mt-6 max-w-md p-6 sm:p-8">
      <h1 className="display text-3xl">Enter the lab</h1>
      <p className="mt-2 text-cocoa">Pick the handle that goes on your batches and notes. There is no password, and it stays in this browser.</p>
      <form onSubmit={submit} noValidate className="mt-6 space-y-5">
        <Field
          label="Handle"
          value={handle}
          error={error}
          onChange={(event) => setHandle(event.target.value)}
          placeholder="chef_chaos"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />
        <button type="submit" className="btn btn-primary w-full">
          Log In
        </button>
      </form>
    </section>
  )
}

export default LoginPage
