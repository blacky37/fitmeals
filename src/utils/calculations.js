export const calculateTotalMacros = (recipes) => {
  return recipes.reduce((total, recipe) => ({
    calories: total.calories + recipe.calories,
    protein: total.protein + recipe.protein,
    carbs: total.carbs + recipe.carbs,
    fats: total.fats + recipe.fats
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 })
}

export const formatMacros = (macros) => {
  return {
    calories: Math.round(macros.calories),
    protein: Math.round(macros.protein),
    carbs: Math.round(macros.carbs),
    fats: Math.round(macros.fats)
  }
}
