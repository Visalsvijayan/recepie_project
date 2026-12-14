import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('emilys')
  const [password, setPassword] = useState('emilyspass')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setBusy(true)
    try { await login(username, password); navigate('/dashboard', { replace: true }) }
    catch (err) { setError(err instanceof Error ? err.message : 'Something went wrong') }
    finally { setBusy(false) }
  }
  return <main className="min-h-screen bg-cream p-4"><div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl lg:grid-cols-2">
    <section className="relative hidden min-h-[700px] overflow-hidden bg-stone-900 lg:block"><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=85" className="absolute inset-0 h-full w-full object-cover opacity-75" alt="Fresh ingredients and a colorful meal" /><div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/15 to-stone-900/10" /><div className="absolute left-12 top-12 text-2xl font-black text-white">✳ recipe explorer</div><div className="absolute bottom-14 left-12 right-12 text-white"><p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-orange-300">Good food, good mood</p><h1 className="max-w-lg text-5xl font-black leading-tight">Find your next favourite <span className="text-orange-300">flavour.</span></h1><p className="mt-5 max-w-md text-lg text-white/80">A little inspiration for every meal, every mood and every moment.</p></div></section>
    <section className="flex items-center justify-center px-6 py-12 sm:px-12"><div className="w-full max-w-md"><div className="mb-10 lg:hidden"><div className="text-2xl font-black text-ink">✳ recipe<span className="text-orange-600">explorer</span></div></div><p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-orange-600">Welcome back</p><h2 className="text-4xl font-black tracking-tight text-ink">Let's get cooking.</h2><p className="mt-3 text-stone-500">Sign in to explore something delicious.</p>
      <form onSubmit={handleSubmit} className="mt-9 space-y-5"><label className="block"><span className="mb-2 block text-sm font-bold text-stone-700">Username</span><input required value={username} onChange={e=>setUsername(e.target.value)} className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100" placeholder="Enter your username" /></label><label className="block"><span className="mb-2 block text-sm font-bold text-stone-700">Password</span><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100" placeholder="Enter your password" /></label>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<button disabled={busy} className="w-full rounded-2xl bg-orange-500 px-5 py-4 font-extrabold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 disabled:opacity-60">{busy ? 'Signing in…' : 'Login →'}</button></form>
      <div className="mt-7 rounded-2xl bg-orange-50 p-4 text-sm text-stone-600"><p className="font-bold text-ink">Demo credentials</p><p>Username: <code>emilys</code></p><p>Password: <code>emilyspass</code></p></div><p className="mt-8 text-center text-xs text-stone-400">Powered by DummyJSON demo authentication</p>
    </div></section>
  </div></main>
}