import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productAPI, categoryAPI } from '../api/services';
import HeroCarousel from '../components/HeroCarousel';
import CategoryCard from '../components/CategoryCard';
import ProductCarousel from '../components/ProductCarousel';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { PROMO_BANNERS } from '../utils/images';

const Home = () => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [topDeals, setTopDeals] = useState([]);
  const [trending, setTrending] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [arrivals, deals, cats, trendingRes] = await Promise.all([
          productAPI.getNewArrivals(),
          productAPI.getTopDeals(),
          categoryAPI.getAll(),
          productAPI.getAll({ page: 0, size: 8, sortBy: 'rating', sortDir: 'desc' }),
        ]);
        setNewArrivals(arrivals.data.data || []);
        setTopDeals(deals.data.data || []);
        setCategories(cats.data.data || []);
        setTrending(trendingRes.data.data?.content || []);
      } catch (err) {
        console.error('Failed to load home data', err);
        if (!err.response) {
          toast.error('Backend not reachable. Restart Spring Boot on port 8081.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="bg-gray-100 min-h-screen">
      <HeroCarousel />

      {/* Category grid — 2 cols mobile, up to 6 desktop */}
      <section className="max-w-7xl mx-auto px-2 sm:px-4 py-3" aria-label="Shop by category">
        <div className="bg-white shadow-sm border border-gray-100 rounded-sm overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-0 divide-x divide-y sm:divide-y-0 divide-gray-100">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 space-y-4">
        {/* Promo banners */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3" aria-label="Special offers">
          {PROMO_BANNERS.map((banner) => (
            <Link
              key={banner.title}
              to={banner.link}
              className="relative rounded-sm overflow-hidden shadow-sm group h-28 sm:h-32 md:h-36"
              aria-label={`${banner.title} - ${banner.subtitle}`}
            >
              <img
                src={banner.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-3">
                <span className={`text-xs font-bold text-white px-2 py-0.5 rounded-sm ${banner.accent} mb-1`}>
                  {banner.title}
                </span>
                <span className="text-white text-sm font-medium">{banner.subtitle}</span>
              </div>
            </Link>
          ))}
        </section>

        <ProductCarousel
          title="Top Deals"
          products={topDeals}
          viewAllLink="/products?sortBy=price&sortDir=desc"
          viewAllLabel="See all deals"
        />

        <ProductCarousel
          title="New Arrivals"
          products={newArrivals}
          viewAllLink="/products?sortBy=createdAt&sortDir=desc"
          viewAllLabel="See all"
        />

        <ProductCarousel
          title="Trending Now"
          products={trending}
          viewAllLink="/products?sortBy=rating&sortDir=desc"
          viewAllLabel="See all"
        />

        {/* Seasonal offers banner */}
        <section
          className="relative rounded-sm overflow-hidden shadow-sm bg-gradient-to-r from-blue-600 to-indigo-700 min-h-[140px] sm:min-h-[180px]"
          aria-label="Seasonal offers"
        >
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200&h=300&fit=crop"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
            loading="lazy"
          />
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-10 py-8 sm:py-10">
            <div className="text-center sm:text-left text-white">
              <p className="text-yellow-300 font-bold text-sm uppercase tracking-wide">Limited Time</p>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">Up to 50% Off Everything</h2>
              <p className="text-white/90 mt-2 text-sm sm:text-base">
                Season sale on electronics, fashion & home essentials
              </p>
            </div>
            <Link
              to="/products"
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 px-8 rounded-sm shadow-lg transition whitespace-nowrap"
              aria-label="Explore all offers"
            >
              Explore Offers
            </Link>
          </div>
        </section>

        {/* Featured grid */}
        {topDeals.length > 0 && (
          <section className="bg-white shadow-sm border border-gray-100 rounded-sm" aria-labelledby="featured-heading">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h2 id="featured-heading" className="text-lg sm:text-xl font-semibold text-gray-800">
                Best of ShopEase
              </h2>
              <Link to="/products" className="text-sm font-semibold text-primary-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4">
              {topDeals.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Home;
