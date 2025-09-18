interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  productCounts: Record<string, number>;
}

export default function CategoryFilter({ 
  categories, 
  selectedCategory, 
  onCategoryChange, 
  productCounts 
}: CategoryFilterProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
              selectedCategory === category
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:text-purple-600"
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
            {category !== "all" && productCounts[category] && (
              <span className="ml-2 bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs">
                {productCounts[category]}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}