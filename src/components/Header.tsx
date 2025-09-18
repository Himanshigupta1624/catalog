import Link from 'next/link';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export default function Header({ searchTerm, onSearchChange }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Elegant Collection
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors duration-300">
              Home
            </Link>
            <Link href="/catalog" className="text-gray-700 hover:text-purple-600 transition-colors duration-300">
              Catalog
            </Link>
            <Link href="#" className="text-gray-700 hover:text-purple-600 transition-colors duration-300">
              About
            </Link>
            <Link href="#" className="text-gray-700 hover:text-purple-600 transition-colors duration-300">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-full hover:shadow-lg transition-all duration-300">
              🛒
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}