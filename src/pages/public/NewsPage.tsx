import React from 'react'
import Card from '../../components/Card'
import { mockNewsItems } from '../../mock-data'

const NewsPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold mb-12">News & Updates</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mockNewsItems.map(news => (
            <Card key={news.id} hover>
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                {news.category}
              </span>
              <h3 className="text-xl font-semibold mb-2">{news.title}</h3>
              <p className="text-gray-600 mb-4">{news.content}</p>
              <div className="flex justify-between text-sm text-gray-500">
                <span>{new Date(news.publishedDate).toLocaleDateString()}</span>
                <span>{news.author}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NewsPage
