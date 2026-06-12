import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiGrid } from 'react-icons/fi';
import { getCategoryImage } from '../utils/images';

const CategoryCard = ({ category }) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = getCategoryImage(category);

  return (
    <Link
      to={`/products?categoryId=${category.id}`}
      className="flex flex-col items-center p-3 sm:p-4 bg-white hover:shadow-md transition-shadow rounded-sm group"
      aria-label={`Browse ${category.name}`}
    >
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
        {!imgError ? (
          <img
            src={imageSrc}
            alt={category.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="flex flex-col items-center text-primary-600" aria-hidden="true">
            <FiGrid size={28} />
            <span className="text-lg mt-0.5">🛍️</span>
          </span>
        )}
      </div>
      <span className="text-xs sm:text-sm font-medium text-gray-700 text-center line-clamp-2 leading-tight">
        {category.name}
      </span>
    </Link>
  );
};

export default CategoryCard;
