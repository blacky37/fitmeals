import { createContext, useContext, useState } from 'react'

const MealPlanContext = createContext()

export const useMealPlan = () => {
  const context = useContext(MealPlanContext)
  if (!context) throw new Error('useMealPlan must be used within MealPlanProvider')
  return context
}

export const MealPlanProvider = ({ children }) => {
  const [mealPlan, setMealPlan] = useState([])

  const addToMealPlan = (recipe) => {
    setMealPlan(prev => [...prev, recipe])
  }

  const removeFromMealPlan = (recipeId) => {
    setMealPlan(prev => prev.filter(r => r.id !== recipeId))
  }

  const clearMealPlan = () => {
    setMealPlan([])
  }

  return (
    <MealPlanContext.Provider value={{ mealPlan, addToMealPlan, removeFromMealPlan, clearMealPlan }}>
      {children}
    </MealPlanContext.Provider>
  )
}
