import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import type { Recipe } from '../types'

export default function RecipeDetails() {
  const { id } = useParams<{ id: string }>()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    fetch(`https://dummyjson.com/recipes/${id}`, {signal:controller.signal}).then(r=>{if(!r.ok) throw new Error('Recipe not found'); return r.json() as Promise<Recipe>}).then(setRecipe).catch(e=>{if(!(e instanceof DOMException && e.name === 'AbortError')) setError(e instanceof Error ? e.message : 'Could not load recipe')}).finally(()=>{if(!controller.signal.aborted) setLoading(false)})
    return () => controller.abort()
  }, [id])
  return <><Navbar/><main className="mx-auto max-w-6xl px-5 py-8"><Link to="/recipes" className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-3 text-sm font-bold text-stone-700 hover:border-orange-300">← Back to recipes</Link>
    {loading ? <div className="mt-8 h-[28rem] animate-pulse rounded-3xl bg-orange-100"/> : error || !recipe ? <p className="mt-8 rounded-2xl bg-red-50 p-6 text-red-700">{error || 'Recipe not found'}</p> : <>
      <section className="mt-8 grid gap-8 lg:grid-cols-2"><div className="overflow-hidden rounded-[2rem]"><img src={recipe.image} alt={recipe.name} className="h-full max-h-[510px] min-h-[320px] w-full object-cover"/></div><div className="flex flex-col justify-center"><p className="text-sm font-bold uppercase tracking-[.2em] text-orange-600">{recipe.cuisine} cuisine</p><h1 className="mt-3 text-4xl font-black leading-tight text-ink sm:text-5xl">{recipe.name}</h1><p className="mt-4 text-stone-500">{recipe.mealType?.join(' · ') || 'A delicious recipe to try at home.'}</p><div className="mt-5 flex items-center gap-2 text-amber-600"><span className="text-xl">★</span><strong>{recipe.rating.toFixed(1)}</strong><span className="text-sm text-stone-500">({recipe.reviewCount} reviews)</span></div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">{[['Prep time',`${recipe.prepTimeMinutes} min`],['Cook time',`${recipe.cookTimeMinutes} min`],['Servings',String(recipe.servings)],['Difficulty',recipe.difficulty],['Calories',`${recipe.caloriesPerServing} kcal`]].map(([label,value])=><div key={label} className="rounded-2xl bg-orange-50 p-4"><p className="text-xs font-semibold text-stone-500">{label}</p><p className="mt-1 font-extrabold capitalize text-ink">{value}</p></div>)}</div>
      </div></section>
      <section className="mt-12 grid gap-10 border-t border-orange-100 pt-10 md:grid-cols-[.8fr_1.2fr]"><div><p className="text-sm font-bold uppercase tracking-widest text-orange-600">What you'll need</p><h2 className="mt-2 text-2xl font-black text-ink">Ingredients</h2><ul className="mt-6 space-y-3">{recipe.ingredients.map((item,i)=><li key={i} className="flex items-start gap-3 rounded-xl bg-white p-3 text-stone-700 shadow-sm"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange-100 text-xs font-black text-orange-700">{i+1}</span>{item}</li>)}</ul></div>
      <div><p className="text-sm font-bold uppercase tracking-widest text-orange-600">Let's get started</p><h2 className="mt-2 text-2xl font-black text-ink">Cooking instructions</h2><ol className="mt-6 space-y-5">{recipe.instructions.map((step,i)=><li key={i} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-ink font-black text-white">{String(i+1).padStart(2,'0')}</span><p className="pt-2 leading-relaxed text-stone-600">{step}</p></li>)}</ol></div></section>
    </>}
  </main></>
}