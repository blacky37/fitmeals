import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Heart, Clock, Target } from 'lucide-react'
import Button from '../components/ui/Button'
import RecipeCard from '../components/RecipeCard'
import { recipes } from '../data/recipes'

export default function Home() {
  const navigate = useNavigate()
  const trendingRecipes = recipes.slice(0, 6)

  const goals = [
    { id: 'weight-loss', label: 'Weight Loss', icon: Target, color: 'bg-blue-500' },
    { id: 'muscle-gain', label: 'Muscle Gain', icon: Heart, color: 'bg-red-500' },
    { id: 'vegetarian', label: 'Vegetarian', icon: Clock, color: 'bg-green-500' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Find recipes tailored to your lifestyle
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Healthy, simple and aligned with your fitness goals
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {goals.map(goal => (
                <Button
                  key={goal.id}
                  size="lg"
                  onClick={() => navigate(`/recipes?goal=${goal.id}`)}
                  className="flex items-center gap-2"
                >
                  <goal.icon className="w-5 h-5" />
                  {goal.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Trending Recipes</h2>
            <Link to="/recipes">
              <Button variant="outline" className="flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Why FitMeals */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why FitMeals?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Health-Focused</h3>
              <p className="text-gray-600">
                Every recipe is designed with your health and fitness goals in mind
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Simple Ingredients</h3>
              <p className="text-gray-600">
                Easy-to-find ingredients that won't break the bank
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pre-Calculated Calories</h3>
              <p className="text-gray-600">
                Know exactly what you're eating with detailed macro breakdowns
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
