'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
}

const products: Product[] = [
  // Shirts
  { id: 1, name: "Classic White Shirt", category: "shirts", price: "$45", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop", description: "Timeless white cotton shirt perfect for any occasion" },
  { id: 2, name: "Casual Blue Denim Shirt", category: "shirts", price: "$55", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop", description: "Comfortable denim shirt for casual outings" },
  { id: 3, name: "Formal Black Shirt", category: "shirts", price: "$65", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=400&fit=crop", description: "Elegant black shirt for formal events" },
  
  // Coats
  { id: 4, name: "Winter Wool Coat", category: "coats", price: "$199", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop", description: "Warm and stylish wool coat for winter" },
  { id: 5, name: "Trench Coat Classic", category: "coats", price: "$149", image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=300&h=400&fit=crop", description: "Timeless trench coat for rainy days" },
  { id: 6, name: "Leather Jacket", category: "coats", price: "$179", image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=300&h=400&fit=crop", description: "Edgy leather jacket for a bold look" },
  
  // Lenghas
  { id: 7, name: "Royal Blue Lehenga", category: "lenghas", price: "$299", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop", description: "Stunning royal blue lehenga with intricate embroidery" },
  { id: 8, name: "Pink Wedding Lehenga", category: "lenghas", price: "$449", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop", description: "Gorgeous pink lehenga perfect for weddings" },
  { id: 9, name: "Golden Festive Lehenga", category: "lenghas", price: "$399", image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop", description: "Luxurious golden lehenga for special occasions" },
  
  // Sarees
  { id: 10, name: "Silk Banarasi Saree", category: "sarees", price: "$189", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop", description: "Traditional Banarasi silk saree with gold borders" },
  { id: 11, name: "Cotton Handloom Saree", category: "sarees", price: "$89", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop", description: "Comfortable cotton saree for daily wear" },
  { id: 12, name: "Designer Georgette Saree", category: "sarees", price: "$129", image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop", description: "Elegant georgette saree with modern prints" },
  
  // Pants
  { id: 13, name: "Formal Black Trousers", category: "pants", price: "$59", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=400&fit=crop", description: "Classic black trousers for office wear" },
  { id: 14, name: "Casual Chinos", category: "pants", price: "$49", image: "https://images.unsplash.com/photo-1506629905607-bb075ff38e8a?w=300&h=400&fit=crop", description: "Comfortable chinos for casual occasions" },
  { id: 15, name: "Designer Palazzo Pants", category: "pants", price: "$69", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop", description: "Flowy palazzo pants for comfort and style" },
  
  // Kids Wear
  { id: 16, name: "Kids Party Dress", category: "kids wear", price: "$39", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=400&fit=crop", description: "Adorable party dress for little princesses" },
  { id: 17, name: "Boys Casual Set", category: "kids wear", price: "$35", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=300&h=400&fit=crop", description: "Comfortable casual set for active boys" },
  { id: 18, name: "Traditional Kids Wear", category: "kids wear", price: "$45", image: "https://images.unsplash.com/photo-1551277197-6834f496557c?w=300&h=400&fit=crop", description: "Beautiful traditional outfit for festivals" },
  
  // Anarkali Suits
  { id: 19, name: "Elegant Anarkali Suit", category: "anarkali suits", price: "$159", image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop", description: "Graceful anarkali suit with delicate embroidery" },
  { id: 20, name: "Party Wear Anarkali", category: "anarkali suits", price: "$189", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop", description: "Stunning anarkali suit perfect for parties" },
  { id: 21, name: "Designer Anarkali Set", category: "anarkali suits", price: "$219", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop", description: "Designer anarkali with modern cuts and patterns" },
];

const categories = [
  "all",
  "shirts",
  "coats", 
  "lenghas",
  "sarees",
  "pants",
  "kids wear",
  "anarkali suits"
];

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Elegant Collection
            </Link>
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Complete Collection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our extensive range of clothing for every occasion and style preference
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:text-purple-600"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
                {category !== "all" && (
                  <span className="ml-2 bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs">
                    {products.filter(p => p.category === category).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
            {selectedCategory !== "all" && ` in "${selectedCategory}"`}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-purple-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-purple-600">{product.price}</span>
                  <div className="flex gap-2">
                    <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:shadow-lg transition-all duration-300">
                      Add to Cart
                    </button>
                    <button className="border border-purple-600 text-purple-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300">
                      ♡
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchTerm("");
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Back to Home */}
      <div className="text-center py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}