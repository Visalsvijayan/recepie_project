import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const linkClass = ({ isActive }: { isActive: boolean }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-orange-100 text-orange-700' : 'text-stone-600 hover:bg-stone-100'}`
  return <header className="sticky top-0 z-20 border-b border-orange-100/80 bg-cream/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
      <NavLink to="/dashboard" className="flex items-center gap-2 text-xl font-black tracking-tight text-ink"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-500 text-xl text-white">✳</span> recipe<span className="text-orange-600">explorer</span></NavLink>
      <nav className="hidden items-center gap-2 sm:flex"><NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink><NavLink to="/recipes" className={linkClass}>Recipes</NavLink></nav>
      <div className="flex items-center gap-3"><span className="hidden text-sm text-stone-500 md:block">Hi, {user?.firstName || user?.username}</span><button onClick={() => { logout(); navigate('/login') }} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-stone-700 hover:border-orange-300 hover:text-orange-700">Log out</button></div>
    </div>
    <nav className="flex justify-center gap-2 pb-3 sm:hidden"><NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink><NavLink to="/recipes" className={linkClass}>Recipes</NavLink></nav>
  </header>
}