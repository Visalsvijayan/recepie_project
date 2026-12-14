import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import RecipeCard from '../components/RecipeCard'
import type { Recipe, RecipesResponse } from '../types'

export default function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true); setError('')
    const url = search.trim() ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(search)}` : 'https://dummyjson.com/recipes?limit=30'
    fetch(url, { signal: controller.signal }).then(r=>{if(!r.ok) throw new Error('Unable to fetch recipes'); return r.json() as Promise<RecipesResponse>}).then(d=>setRecipes(d.recipes)).catch(e=>{if(!(e instanceof DOMException && e.name === 'AbortError')) setError(e instanceof Error ? e.message : 'Something went wrong')}).finally(()=>{if(!controller.signal.aborted) setLoading(false)})
    return () => controller.abort()
  }, [search])
  return <><Navbar/><main className="mx-auto min-h-screen max-w-7xl px-5 py-10"><div className="mb-8"><p className="text-sm font-bold uppercase tracking-[.2em] text-orange-600">The recipe collection</p><h1 className="mt-2 text-4xl font-black text-ink">Explore recipes<span className="text-orange-500">.</span></h1><p className="mt-3 text-stone-500">From quick weekday meals to something worth celebrating.</p></div>
    <div className="mb-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-orange-100 bg-white px-5 py-2 shadow-soft"><span className="text-xl text-orange-500">⌕</span><input value={search} onChange={e=>setSearchParams(e.target.value ? {q:e.target.value} : {})} placeholder="Search by recipe name…" className="w-full bg-transparent py-3 outline-none placeholder:text-stone-400"/>{search && <button onClick={()=>setSearchParams({})} className="text-sm font-bold text-orange-700">Clear</button>}</div>
    {loading ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3,4,5,6].map(n=><div key={n} className="h-80 animate-pulse rounded-3xl bg-orange-100" />)}</div> : error ? <p className="rounded-2xl bg-red-50 p-6 text-red-700">{error}</p> : recipes.length ? <><p className="mb-5 text-sm text-stone-500">{recipes.length} recipes found{search ? ` for “${search}”` : ''}</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{recipes.map(recipe=><RecipeCard key={recipe.id} recipe={recipe}/>)}</div></> : <div className="rounded-3xl bg-white py-20 text-center shadow-soft"><div className="text-5xl">🥣</div><h2 className="mt-4 text-xl font-black text-ink">No recipes found</h2><p className="mt-2 text-stone-500">Try another search term.</p></div>}
  </main></>
}