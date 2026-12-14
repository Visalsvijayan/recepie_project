import { Link } from 'react-router-dom'
import type { Recipe } from '../types'

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return <article className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl">
    <div className="relative h-52 overflow-hidden"><img src={recipe.image} alt={recipe.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-orange-700">{recipe.cuisine}</span></div>
    <div className="p-5"><div className="mb-2 flex items-center justify-between gap-2"><h3 className="line-clamp-1 text-lg font-extrabold text-ink">{recipe.name}</h3><span className="shrink-0 text-sm font-bold text-amber-600">★ {recipe.rating.toFixed(1)}</span></div>
      <div className="mb-5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-stone-500"><span>{recipe.difficulty}</span><span>•</span><span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span><span>•</span><span>{recipe.reviewCount} reviews</span></div>
      <Link to={`/recipes/${recipe.id}`} className="inline-flex w-full items-center justify-center rounded-full bg-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600">View details <span className="ml-2">→</span></Link>
    </div>
  </article>
}