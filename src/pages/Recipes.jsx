import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import RecipeFilters from '../components/RecipeFilters'
import { recipes } from '../data/recipes'
import { filterRecipes } from '../utils/filters'

export default function Recipes() {
  const [searchParams] = useSearchParams()
  const [filteredRecipes, setFilteredRecipes] = useState(recipes)
  const [filters, setFilters] = useState({})

  useEffect(() => {
    const goal = searchParams.get('goal')
    if (goal) {
      const goalFiltered = recipes.filter(r => r.goal === goal)
      setFilteredRecipes(goalFiltered)
    }
  }, [searchParams])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    const filtered = filterRecipes(recipes, newFilters)
    const goal = searchParams.get('goal')
    if (goal) {
      setFilteredRecipes(filtered.filter(r => r.goal === goal))
    } else {
      setFilteredRecipes(filtered)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Browse Recipes</h1>
        
        <RecipeFilters onFilterChange={handleFilterChange} />
        
        <div className="mb-4 text-gray-600">
          Showing {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No recipes found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}
