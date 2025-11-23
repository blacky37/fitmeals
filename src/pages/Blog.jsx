import { Clock, ArrowRight } from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { blogPosts } from '../data/blogPosts'

export default function Blog() {
  const categories = ['All', 'Nutrition', 'Fitness', 'Lifestyle']

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog & Tips</h1>
        <p className="text-gray-600 text-lg mb-8">
          Expert advice on nutrition, fitness, and healthy living
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map(cat => (
            <Badge key={cat} variant="primary" className="cursor-pointer hover:bg-primary-200 transition-colors">
              {cat}
            </Badge>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map(post => (
            <Card key={post.id} className="hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Badge variant="success" className="mb-3">{post.category}</Badge>
                <h3 className="font-bold text-xl mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime} min read</span>
                  </div>
                  <span>{post.date}</span>
                </div>
                
                <button className="mt-4 text-primary-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Read more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
