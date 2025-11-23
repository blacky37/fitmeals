import { useState } from 'react'
import Input from './ui/Input'
import Button from './ui/Button'

export default function RecipeFilters({ onFilterChange }) {
  const [filters, setFilters] = useState({
    minCalories: '',
    maxCalories: '',
    prepTime: '',
    difficulty: ''
  })

  const handleChange = (field, value) => {
    const newFilters = { ...filters, [field]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleReset = () => {
    const resetFilters = { minCalories: '', maxCalories: '', prepTime: '', difficulty: '' }
    setFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-8">
      <h3 className="font-bold text-lg mb-4">Filter Recipes</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Input
          type="number"
          label="Min Calories"
          placeholder="0"
          value={filters.minCalories}
          onChange={(e) => handleChange('minCalories', e.target.value)}
        />
        <Input
          type="number"
          label="Max Calories"
          placeholder="1000"
          value={filters.maxCalories}
          onChange={(e) => handleChange('maxCalories', e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Prep Time</label>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            value={filters.prepTime}
            onChange={(e) => handleChange('prepTime', e.target.value)}
          >
            <option value="">Any</option>
            <option value="15">15 min</option>
            <option value="30">30 min</option>
            <option value="60">60 min</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            value={filters.difficulty}
            onChange={(e) => handleChange('difficulty', e.target.value)}
          >
            <option value="">Any</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>
      <Button variant="secondary" size="sm" onClick={handleReset} className="mt-4">
        Reset Filters
      </Button>
    </div>
  )
}
