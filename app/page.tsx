'use client';

import { useState } from 'react';
import productsData from '../data/products.json';

interface Product {
  id: number;
  name: string;
  fullName: string;
  category: string;
  description: string;
  icon: string;
  features: string[];
  useCases: string[];
  pricing: string;
  link: string;
}

export default function Home() {
  const products: Product[] = productsData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Compute': 'bg-blue-500',
      'Storage': 'bg-green-500',
      'Database': 'bg-purple-500',
      'Networking': 'bg-cyan-500',
      'Containers': 'bg-indigo-500',
      'AI & ML': 'bg-pink-500',
      'Application Integration': 'bg-orange-500',
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
              <rect width="100" height="100" rx="20" fill="#FF9900"/>
              <path d="M30 50L50 30L70 50L50 70L30 50Z" fill="white"/>
              <path d="M50 30V70M30 50H70" stroke="#FF9900" strokeWidth="4"/>
            </svg>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
              AWS Products
            </h1>
          </div>
          <p className="text-2xl text-gray-700 mb-2">
            Complete Guide to AWS Services
          </p>
          <p className="text-sm text-gray-500">
            {products.length} products across {categories.length - 1} categories
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search AWS products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-full focus:outline-none focus:border-orange-500 shadow-lg"
              />
              <svg className="absolute right-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-100 hover:border-orange-300 flex flex-col"
            >
              {/* Header */}
              <div className={`${getCategoryColor(product.category)} p-4 text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-4xl">{product.icon}</span>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold">{product.name}</h3>
                <p className="text-sm opacity-90">{product.fullName}</p>
              </div>

              {/* Body */}
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase">Key Features</h4>
                  <div className="space-y-1">
                    {product.features.slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-orange-500 text-xs mt-0.5">✓</span>
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Use Cases */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase">Common Use Cases</h4>
                  <div className="flex flex-wrap gap-1">
                    {product.useCases.slice(0, 3).map((useCase, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-gray-600">Pricing</span>
                    <span className="text-sm font-bold text-orange-600">{product.pricing}</span>
                  </div>

                  {/* Learn More Button */}
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium text-sm"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No products found matching your criteria</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-600 bg-white shadow-md rounded-lg p-6">
          <p className="mb-2 font-semibold text-gray-800">
            📚 About This Guide
          </p>
          <p className="mb-4">
            This is a curated guide to AWS products and services. For the most up-to-date information and complete documentation, visit the official AWS website.
          </p>
          <p>
            <a 
              href="https://aws.amazon.com/products/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-800 hover:underline font-medium"
            >
              Official AWS Products →
            </a>
          </p>
          <p className="mt-4 text-xs text-gray-500">
            Contribute on{' '}
            <a 
              href="https://github.com/dickren123/aws-products" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
