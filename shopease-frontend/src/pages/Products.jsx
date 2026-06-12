import { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productAPI, categoryAPI } from '../api/services';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiSearch, FiFilter } from 'react-icons/fi';

const SUGGESTIONS = [
  { label: 'Browse all products', link: '/products' },
  { label: 'Top deals', link: '/products?sortBy=price&sortDir=desc' },
  { label: 'New arrivals', link: '/products?sortBy=createdAt&sortDir=desc' },
  { label: 'Best rated', link: '/products?sortBy=rating&sortDir=desc' },
];

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    categoryId: searchParams.get('categoryId') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sortBy: searchParams.get('sortBy') || 'createdAt',
    sortDir: searchParams.get('sortDir') || 'desc',
  });

  useEffect(() => {
    categoryAPI.getAll().then((res) => setCategories(res.data.data || []));
  }, []);

  useEffect(() => {
    setFilters({
      search: searchParams.get('search') || '',
      categoryId: searchParams.get('categoryId') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      sortBy: searchParams.get('sortBy') || 'createdAt',
      sortDir: searchParams.get('sortDir') || 'desc',
    });
    setPage(0);
  }, [searchParams]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, size: 12, sortBy: filters.sortBy, sortDir: filters.sortDir };
      if (filters.search) params.search = filters.search;
      if (filters.categoryId) params.categoryId = filters.categoryId;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;

      const { data } = await productAPI.getAll(params);
      setProducts(data.data.content || []);
      setTotalPages(data.data.totalPages || 0);
    } catch (err) {
      console.error(err);
      setProducts([]);
      if (!err.response) {
        toast.error('Cannot reach server. Is the backend running on port 8081?');
      } else {
        toast.error(err.response?.data?.message || 'Failed to load products');
      }
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const activeCategory = categories.find((c) => String(c.id) === String(filters.categoryId));

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {/* Page header */}
        <div className="bg-white shadow-sm border border-gray-100 rounded-sm p-4 mb-4">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            {filters.search ? `Results for "${filters.search}"` : activeCategory ? activeCategory.name : 'All Products'}
          </h1>
          {!loading && products.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              Showing page {page + 1} of {totalPages || 1}
            </p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
          {/* Filters sidebar */}
          <aside className="lg:w-64 space-y-3" aria-label="Product filters">
            <button
              type="button"
              className="lg:hidden flex items-center gap-2 btn-secondary w-full"
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
            >
              <FiFilter /> Filters & Sort
            </button>

            <div className={`space-y-3 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <form onSubmit={handleSearch} className="relative bg-white shadow-sm border border-gray-100 rounded-sm p-3">
                <label className="text-sm font-medium text-gray-700 block mb-2">Search</label>
                <div className="relative">
                  <input
                    type="search"
                    placeholder="Search products..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="input-field pr-10"
                    aria-label="Search products"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600" aria-label="Search">
                    <FiSearch />
                  </button>
                </div>
              </form>

              <div className="card p-4 space-y-4">
                <div>
                  <label htmlFor="filter-category" className="text-sm font-medium text-gray-700">Category</label>
                  <select
                    id="filter-category"
                    value={filters.categoryId}
                    onChange={(e) => handleFilterChange('categoryId', e.target.value)}
                    className="input-field mt-1"
                  >
                    <option value="">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-700">Price Range (₹)</span>
                  <div className="flex gap-2 mt-1">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      className="input-field"
                      aria-label="Minimum price"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      className="input-field"
                      aria-label="Maximum price"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="filter-sort" className="text-sm font-medium text-gray-700">Sort By</label>
                  <select
                    id="filter-sort"
                    value={`${filters.sortBy}-${filters.sortDir}`}
                    onChange={(e) => {
                      const [sortBy, sortDir] = e.target.value.split('-');
                      setFilters((prev) => ({ ...prev, sortBy, sortDir }));
                      setPage(0);
                    }}
                    className="input-field mt-1"
                  >
                    <option value="createdAt-desc">Newest First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Rating: High to Low</option>
                  </select>
                </div>

                <button type="button" onClick={fetchProducts} className="btn-primary w-full">
                  Apply Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div className="flex-1">
            {loading ? (
              <LoadingSpinner fullScreen />
            ) : products.length === 0 ? (
              <section className="bg-white shadow-sm border border-gray-100 rounded-sm p-8 sm:p-12 text-center" aria-label="No results">
                <div className="text-6xl mb-4" role="img" aria-label="empty">🔍</div>
                <h2 className="text-xl font-bold text-gray-800">No products found</h2>
                <p className="text-gray-500 mt-2 max-w-md mx-auto">
                  We couldn&apos;t find anything matching your search. Try different keywords or browse our suggestions below.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((s) => (
                    <Link
                      key={s.link}
                      to={s.link}
                      className="px-4 py-2 bg-primary-50 text-primary-700 rounded-sm text-sm font-medium hover:bg-primary-100 transition"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
                <Link to="/" className="inline-block mt-6 text-primary-600 font-semibold hover:underline">
                  Back to Home
                </Link>
              </section>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                  {products.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
                {totalPages > 1 && (
                  <nav className="flex justify-center items-center gap-2 mt-8" aria-label="Pagination">
                    <button
                      type="button"
                      onClick={() => setPage(Math.max(0, page - 1))}
                      disabled={page === 0}
                      className="btn-secondary"
                      aria-label="Previous page"
                    >
                      Previous
                    </button>
                    <span className="py-2 px-4 text-sm text-gray-600">
                      Page {page + 1} of {totalPages}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPage(page + 1)}
                      disabled={page >= totalPages - 1}
                      className="btn-secondary"
                      aria-label="Next page"
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
