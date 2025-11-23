import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Clock, Flame, ChevronLeft, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { getRecipeById } from '../data/recipes'
import { useMealPlan } from '../context/MealPlanContext'

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = getRecipeById(id)
  const { addToMealPlan } = useMealPlan()
  const [checkedIngredients, setCheckedIngredients] = useState([])
  const [added, setAdded] = useState(false)

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Recipe not found</h2>
          <Button onClick={() => navigate('/recipes')}>Back to Recipes</Button>
        </div>
      </div>
    )
  }

  const toggleIngredient = (index) => {
    setCheckedIngredients(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const handleAddToMealPlan = () => {
    addToMealPlan(recipe)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden mb-8 aspect-video">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title and Meta */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{recipe.title}</h1>
          <p className="text-gray-600 text-lg mb-6">{recipe.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {recipe.tags.map(tag => (
              <Badge key={tag} variant="primary">{tag}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="font-semibold">{recipe.calories} calories</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <span className="font-semibold">{recipe.prepTime} min</span>
            </div>
          </div>
        </div>

        {/* Macros */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">Nutrition Facts</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{recipe.protein}g</div>
              <div className="text-sm text-gray-600 mt-1">Protein</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{recipe.carbs}g</div>
              <div className="text-sm text-gray-600 mt-1">Carbs</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-3xl font-bold text-yellow-600">{recipe.fats}g</div>
              <div className="text-sm text-gray-600 mt-1">Fats</div>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
          <ul className="space-y-3">
            {recipe.ingredients.map((ingredient, index) => (
              <li 
                key={index}
                onClick={() => toggleIngredient(index)}
                className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              >
                <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  checkedIngredients.includes(index) 
                    ? 'bg-primary-600 border-primary-600' 
                    : 'border-gray-300'
                }`}>
                  {checkedIngredients.includes(index) && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
                <span className={checkedIngredients.includes(index) ? 'line-through text-gray-400' : ''}>
                  {ingredient}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">Preparation Steps</h2>
          <ol className="space-y-4">
            {recipe.steps.map((step, index) => (
              <li key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <p className="text-gray-700 pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="bg-primary-50 rounded-xl p-8 text-center">
          <Button 
            size="lg" 
            onClick={handleAddToMealPlan}
            disabled={added}
            className="min-w-[200px]"
          >
            {added ? '✓ Added to Meal Plan' : 'Add to My Meals'}
          </Button>
        </div>
      </div>
    </div>
  )
}
