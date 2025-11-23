import { Heart, Github, Twitter, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">FitMeals</h3>
            <p className="text-gray-400 mb-4">
              Your personalized fitness recipe platform. Healthy, simple, and aligned with your goals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/recipes" className="hover:text-white transition-colors">Recipes</a></li>
              <li><a href="/meal-plan" className="hover:text-white transition-colors">Meal Plan</a></li>
              <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/recipes?goal=weight-loss" className="hover:text-white transition-colors">Weight Loss</a></li>
              <li><a href="/recipes?goal=muscle-gain" className="hover:text-white transition-colors">Muscle Gain</a></li>
              <li><a href="/recipes?goal=vegetarian" className="hover:text-white transition-colors">Vegetarian</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> for fitness enthusiasts
          </p>
        </div>
      </div>
    </footer>
  )
}
