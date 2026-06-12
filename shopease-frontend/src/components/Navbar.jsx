import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiUser, FiLogOut, FiPackage, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount, wishlistCount } = useCart();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : '/products');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Main nav — Flipkart-style blue bar */}
      <nav className="bg-primary-600 text-white shadow-md" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="flex items-center gap-3 sm:gap-4 h-14 sm:h-16">
            <Link to="/" className="flex-shrink-0 font-bold text-xl sm:text-2xl tracking-tight">
              Shop<span className="text-yellow-300">Ease</span>
            </Link>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden sm:flex">
              <div className="flex w-full bg-white rounded-sm overflow-hidden shadow-sm">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more"
                  className="flex-1 px-4 py-2 text-gray-800 text-sm outline-none"
                  aria-label="Search products"
                />
                <button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-5 flex items-center justify-center transition"
                  aria-label="Search"
                >
                  <FiSearch size={20} />
                </button>
              </div>
            </form>

            <div className="flex items-center gap-3 sm:gap-5 ml-auto">
              {isAuthenticated() ? (
                <>
                  <Link to="/profile" className="hidden md:flex flex-col items-center text-xs hover:text-yellow-300 transition" aria-label="My account">
                    <FiUser size={20} />
                    <span>Account</span>
                  </Link>
                  <Link to="/orders" className="hidden md:flex flex-col items-center text-xs hover:text-yellow-300 transition" aria-label="My orders">
                    <FiPackage size={20} />
                    <span>Orders</span>
                  </Link>
                  <Link to="/wishlist" className="relative flex flex-col items-center text-xs hover:text-yellow-300 transition" aria-label="Wishlist">
                    <FiHeart size={20} />
                    <span className="hidden sm:inline">Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 sm:right-2 bg-yellow-400 text-gray-900 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <Link to="/cart" className="relative flex flex-col items-center text-xs hover:text-yellow-300 transition" aria-label="Shopping cart">
                    <FiShoppingCart size={20} />
                    <span className="hidden sm:inline">Cart</span>
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 sm:right-2 bg-yellow-400 text-gray-900 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                  {isAdmin() && (
                    <Link to="/admin" className="hidden lg:block text-yellow-300 font-semibold text-sm hover:underline">
                      Admin
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="hidden md:flex flex-col items-center text-xs hover:text-yellow-300 transition"
                    aria-label="Logout"
                  >
                    <FiLogOut size={20} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-semibold hover:text-yellow-300 transition whitespace-nowrap">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="hidden sm:block bg-white text-primary-600 text-sm font-semibold px-3 py-1.5 rounded-sm hover:bg-yellow-50 transition"
                  >
                    Sign Up
                  </Link>
                </>
              )}
              <button
                type="button"
                className="sm:hidden p-1"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile search */}
          <form onSubmit={handleSearch} className="sm:hidden pb-3">
            <div className="flex bg-white rounded-sm overflow-hidden">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-3 py-2 text-gray-800 text-sm outline-none"
                aria-label="Search products"
              />
              <button type="submit" className="bg-yellow-400 px-4 text-gray-900" aria-label="Search">
                <FiSearch size={18} />
              </button>
            </div>
          </form>
        </div>
      </nav>

      {/* Secondary links */}
      <nav className="bg-primary-700 text-white text-sm hidden md:block" aria-label="Quick links">
        <div className="max-w-7xl mx-auto px-4 flex gap-6 py-2">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/products" className="hover:text-yellow-300 transition">All Products</Link>
          <Link to="/products?sortBy=price&sortDir=desc" className="hover:text-yellow-300 transition">Top Deals</Link>
          <Link to="/products?sortBy=createdAt&sortDir=desc" className="hover:text-yellow-300 transition">New Arrivals</Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b shadow-lg px-4 py-3 space-y-2">
          <Link to="/" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/products" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>Products</Link>
          {isAuthenticated() && (
            <>
              <Link to="/orders" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>Orders</Link>
              <Link to="/profile" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>Profile</Link>
              {isAdmin() && <Link to="/admin" className="block py-2 text-primary-600" onClick={() => setMobileOpen(false)}>Admin</Link>}
              <button type="button" onClick={handleLogout} className="block py-2 text-red-500">Logout</button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
