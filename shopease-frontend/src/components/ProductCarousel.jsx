import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import ProductCard from './ProductCard';

const ProductCarousel = ({ title, products, viewAllLink, viewAllLabel = 'View All' }) => {
  if (!products?.length) return null;

  return (
    <section className="bg-white shadow-sm border border-gray-100" aria-labelledby={`section-${title}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h2 id={`section-${title}`} className="text-lg sm:text-xl font-semibold text-gray-800">
          {title}
        </h2>
        {viewAllLink && (
          <Link
            to={viewAllLink}
            className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 bg-primary-50 px-3 py-1.5 rounded-sm"
            aria-label={`${viewAllLabel} for ${title}`}
          >
            {viewAllLabel} <FiChevronRight size={16} />
          </Link>
        )}
      </div>
      <div className="overflow-x-auto scrollbar-hide px-2 sm:px-4 py-4">
        <div className="flex gap-3 sm:gap-4 min-w-min">
          {products.map((product) => (
            <div key={product.id} className="w-[160px] sm:w-[180px] md:w-[200px] flex-shrink-0">
              <ProductCard product={product} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
