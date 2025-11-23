export const filterRecipes = (recipes, filters) => {
  return recipes.filter(recipe => {
    const { minCalories, maxCalories, prepTime, difficulty } = filters
    
    if (minCalories && recipe.calories < minCalories) return false
    if (maxCalories && recipe.calories > maxCalories) return false
    if (prepTime && recipe.prepTime > prepTime) return false
    if (difficulty && recipe.difficulty !== difficulty) return false
    
    return true
  })
}

export const searchRecipes = (recipes, searchTerm) => {
  if (!searchTerm) return recipes
  
  const term = searchTerm.toLowerCase()
  return recipes.filter(recipe => 
    recipe.title.toLowerCase().includes(term) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(term)) ||
    recipe.description.toLowerCase().includes(term)
  )
}
