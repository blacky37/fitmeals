export const recipes = [
  {
    id: 1,
    title: "Grilled Chicken & Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
    calories: 450, protein: 42, carbs: 38, fats: 12,
    prepTime: 25, difficulty: "easy",
    tags: ["high-protein", "gluten-free", "muscle-gain"],
    description: "A perfectly balanced post-workout meal with lean protein and complex carbs.",
    ingredients: ["200g chicken breast", "1 cup cooked quinoa", "1 cup mixed vegetables", "2 tbsp olive oil", "1 tsp garlic powder", "Salt and pepper", "Fresh herbs"],
    steps: ["Season chicken with garlic powder, salt, pepper", "Grill chicken 6-7 minutes per side", "Prepare quinoa per package", "Sauté vegetables", "Arrange and serve"],
    goal: "muscle-gain"
  },
  {
    id: 2,
    title: "Green Smoothie Power Bowl",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&h=600&fit=crop",
    calories: 280, protein: 12, carbs: 42, fats: 8,
    prepTime: 10, difficulty: "easy",
    tags: ["vegetarian", "quick", "weight-loss"],
    description: "Nutrient-packed smoothie bowl to kickstart your morning.",
    ingredients: ["2 cups spinach", "1 frozen banana", "1/2 cup Greek yogurt", "1/2 cup almond milk", "1 tbsp chia seeds", "1 tbsp honey", "Toppings: granola, berries"],
    steps: ["Blend spinach, banana, yogurt, milk", "Pour into bowl", "Add toppings", "Serve immediately"],
    goal: "weight-loss"
  },
  {
    id: 3,
    title: "Salmon with Sweet Potato",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop",
    calories: 520, protein: 38, carbs: 45, fats: 18,
    prepTime: 35, difficulty: "medium",
    tags: ["high-protein", "omega-3", "muscle-gain"],
    description: "Omega-3 rich salmon paired with nutrient-dense sweet potato.",
    ingredients: ["200g salmon fillet", "1 large sweet potato", "2 cups broccoli", "2 tbsp olive oil", "1 lemon", "Garlic", "Fresh dill"],
    steps: ["Preheat oven to 400°F", "Roast sweet potato 25-30 min", "Pan-sear salmon 4-5 min per side", "Steam broccoli", "Plate and serve"],
    goal: "muscle-gain"
  },
  {
    id: 4,
    title: "Veggie Buddha Bowl",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
    calories: 380, protein: 14, carbs: 52, fats: 14,
    prepTime: 20, difficulty: "easy",
    tags: ["vegetarian", "vegan", "fiber-rich"],
    description: "Colorful plant-based bowl packed with vitamins.",
    ingredients: ["1 cup brown rice", "1 cup roasted chickpeas", "1 cup kale", "1/2 avocado", "Cherry tomatoes", "Hummus", "Tahini dressing"],
    steps: ["Cook rice", "Roast chickpeas", "Massage kale", "Arrange in bowl", "Drizzle dressing"],
    goal: "vegetarian"
  },
  {
    id: 5,
    title: "Protein Pancakes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&h=600&fit=crop",
    calories: 320, protein: 28, carbs: 35, fats: 8,
    prepTime: 15, difficulty: "easy",
    tags: ["high-protein", "breakfast", "quick"],
    description: "Fluffy protein-packed pancakes.",
    ingredients: ["1 scoop protein powder", "2 eggs", "1 banana", "1/4 cup oats", "Baking powder", "Berries for topping"],
    steps: ["Mash banana", "Mix all ingredients", "Cook 2-3 min per side", "Top with berries"],
    goal: "muscle-gain"
  },
  {
    id: 6,
    title: "Mediterranean Chickpea Salad",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
    calories: 290, protein: 11, carbs: 38, fats: 10,
    prepTime: 15, difficulty: "easy",
    tags: ["vegetarian", "quick", "weight-loss"],
    description: "Fresh Mediterranean-inspired salad.",
    ingredients: ["2 cups chickpeas", "Cucumber", "Cherry tomatoes", "Olives", "Feta cheese", "Olive oil", "Lemon juice"],
    steps: ["Dice vegetables", "Mix ingredients", "Dress with oil and lemon", "Top with feta"],
    goal: "weight-loss"
  },
  {
    id: 7,
    title: "Turkey Meatballs with Zoodles",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=600&fit=crop",
    calories: 340, protein: 36, carbs: 18, fats: 14,
    prepTime: 30, difficulty: "medium",
    tags: ["high-protein", "low-carb", "weight-loss"],
    description: "Lean turkey meatballs served over zucchini noodles.",
    ingredients: ["400g ground turkey", "1 egg", "Breadcrumbs", "4 zucchinis spiralized", "Marinara sauce", "Parmesan"],
    steps: ["Form and bake meatballs 20 min", "Spiralize zucchini", "Heat marinara", "Sauté zoodles 2-3 min", "Serve together"],
    goal: "weight-loss"
  },
  {
    id: 8,
    title: "Overnight Oats with Berries",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=800&h=600&fit=crop",
    calories: 310, protein: 14, carbs: 48, fats: 8,
    prepTime: 5, difficulty: "easy",
    tags: ["vegetarian", "quick", "breakfast"],
    description: "No-cook breakfast ready when you wake up.",
    ingredients: ["1/2 cup oats", "Greek yogurt", "Almond milk", "Chia seeds", "Honey", "Mixed berries", "Almond butter"],
    steps: ["Mix oats, yogurt, milk, chia seeds", "Add honey", "Refrigerate overnight", "Top with berries in morning"],
    goal: "vegetarian"
  }
]

export const getRecipeById = (id) => recipes.find(r => r.id === parseInt(id))
export const getRecipesByGoal = (goal) => recipes.filter(r => r.goal === goal)
