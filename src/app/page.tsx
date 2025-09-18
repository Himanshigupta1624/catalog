import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Elegant Silk Saree",
      category: "sarees",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Designer Anarkali",
      category: "anarkali suits",
      image: "https://images.unsplash.com/photo-1594736797933-d0411ba2fe65?w=300&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Premium Cotton Shirt",
      category: "shirts",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Traditional Lehenga",
      category: "lenghas",
      image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"></div>
        <div className="relative container mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Siya Ram Ready Made Cloth House Catalog
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Shop No. 15, Gandhi Market, Near Railway Station, Saharanpur, Uttar Pradesh - 247001
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/catalog"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Browse More Collection
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Products Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Collection</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked pieces that showcase the best of our traditional and contemporary designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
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
              </div>
              <div className="p-6">
                <p className="text-sm text-purple-600 font-semibold uppercase tracking-wide mb-2">
                  {product.category}
                </p>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:shadow-lg transition-all duration-300">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Preview */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600">Explore our diverse range of traditional and modern wear</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { name: "Shirts", icon: "👔" },
              { name: "Coats", icon: "🧥" },
              { name: "Lenghas", icon: "👗" },
              { name: "Sarees", icon: "🥻" },
              { name: "Pants", icon: "👖" },
              { name: "Kids Wear", icon: "👶" },
              { name: "Anarkali Suits", icon: "💃" },
            ].map((category) => (
              <Link
                key={category.name}
                href="/catalog"
                className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl hover:from-purple-100 hover:to-pink-100 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-sm font-semibold text-gray-800 text-center">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Visit Our Store</h2>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-bold text-white mb-4">📍 Our Address</h3>
            <p className="text-xl text-purple-100 mb-2">
              <strong>Siya Ram Ready Made Cloth House</strong>
            </p>
            <p className="text-lg text-purple-100 mb-4">
              Shop No. 15, Gandhi Market<br/>
              Near Railway Station<br/>
              Saharanpur, Uttar Pradesh - 247001
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/catalog"
                className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Explore Full Catalog
              </Link>
              <p className="text-purple-100">📞 Contact us for latest arrivals!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
