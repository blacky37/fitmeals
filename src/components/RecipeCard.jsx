import { Link } from 'react-router-dom'
import { Clock, Flame } from 'lucide-react'
import Card from './ui/Card'
import Badge from './ui/Badge'

export default function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`}>
      <Card className="hover:shadow-xl transition-shadow duration-300 h-full">
        <div className="aspect-video w-full overflow-hidden">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2 line-clamp-2">{recipe.title}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{recipe.description}</p>
          
          <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>{recipe.calories} cal</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-blue-500" />
              <span>{recipe.prepTime} min</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {recipe.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="primary">{tag}</Badge>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  )
}
