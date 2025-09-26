import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export default function Navbar({ cartCount, searchValue, setSearchValue }) {
  return (
    <nav className="bg-gray-50 shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Logo */}
        <div className="flex items-center justify-between w-full sm:w-auto">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            MODO Shop
          </Link>
        </div>

        {/* Search bar + cart */}
        <div className="flex items-center w-full sm:w-96 gap-3">
          <input
            type="text"
            placeholder="Search products..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <Link to="/cart" className="relative text-gray-800">
            <ShoppingCartIcon className="w-6 h-6 text-gray-900" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white px-2 py-0.5 rounded-full text-xs">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
