import { useState, useEffect } from 'react'
import { Download, Plus, X } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { recipes } from '../data/recipes'
import { calculateTotalMacros } from '../utils/calculations'
import { Link } from 'react-router-dom'

export default function MealPlan() {
  const [mealPlan, setMealPlan] = useState({ breakfast: null, lunch: null, dinner: null })
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fats: 0 })

  useEffect(() => {
    generateMealPlan()
  }, [])

  useEffect(() => {
    const meals = Object.values(mealPlan).filter(Boolean)
    const calculated = calculateTotalMacros(meals)
    setTotals(calculated)
  }, [mealPlan])

  const generateMealPlan = () => {
    const shuffled = [...recipes].sort(() => Math.random() - 0.5)
    setMealPlan({
      breakfast: shuffled[0] || null,
      lunch: shuffled[1] || null,
      dinner: shuffled[2] || null
    })
  }

  const removeMeal = (mealType) => {
    setMealPlan(prev => ({ ...prev, [mealType]: null }))
  }

  const MealCard = ({ meal, mealType, label }) => {
    if (!meal) {
      return (
        <Card className="p-6 text-center">
          <p className="text-gray-400 mb-4">No {label.toLowerCase()} selected</p>
          <Link to="/recipes">
            <Button variant="outline" size="sm" className="flex items-center gap-2 mx-auto">
              <Plus className="w-4 h-4" />
              Add Recipe
            </Button>
          </Link>
        </Card>
      )
    }

    return (
      <Card className="overflow-hidden">
        <div className="relative">
          <img src={meal.image} alt={meal.title} className="w-full h-48 object-cover" />
          <button
            onClick={() => removeMeal(mealType)}
            className="absolute top-2 right-2 bg-white rounded-full p-1.5 hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4">
          <h4 className="font-bold text-lg mb-2">{meal.title}</h4>
          <div className="flex justify-between text-sm text-gray-600">
            <span>{meal.calories} cal</span>
            <span>P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fats}g</span>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Meal Plan</h1>
          <Button onClick={generateMealPlan} variant="outline">
            Generate New Plan
          </Button>
        </div>

        {/* Daily Totals */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Daily Totals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600">{totals.calories}</div>
              <div className="text-sm text-gray-600 mt-1">Total Calories</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{totals.protein}g</div>
              <div className="text-sm text-gray-600 mt-1">Protein</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{totals.carbs}g</div>
              <div className="text-sm text-gray-600 mt-1">Carbs</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-3xl font-bold text-yellow-600">{totals.fats}g</div>
              <div className="text-sm text-gray-600 mt-1">Fats</div>
            </div>
          </div>
        </div>

        {/* Meals */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">🌅 Breakfast</h3>
            <MealCard meal={mealPlan.breakfast} mealType="breakfast" label="Breakfast" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">☀️ Lunch</h3>
            <MealCard meal={mealPlan.lunch} mealType="lunch" label="Lunch" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">🌙 Dinner</h3>
            <MealCard meal={mealPlan.dinner} mealType="dinner" label="Dinner" />
          </div>
        </div>

        {/* Download CTA */}
        <div className="mt-12 bg-primary-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to cook?</h3>
          <Button size="lg" className="flex items-center gap-2 mx-auto">
            <Download className="w-5 h-5" />
            Download My Plan (PDF)
          </Button>
          <p className="text-sm text-gray-600 mt-3">Get a printable version of your meal plan</p>
        </div>
      </div>
    </div>
  )
}
