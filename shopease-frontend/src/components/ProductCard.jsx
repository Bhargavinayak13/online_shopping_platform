import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar, FiImage } from 'react-icons/fi';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { wishlistAPI } from '../api/services';
import { formatPrice } from '../utils/validation';

const ProductCard = ({ product, compact = false }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart, refreshWishlistCount } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAuthError = (err) => {
    const status = err.response?.status;
    if (status === 401 || status === 403) {
      toast.error('Please login to continue');
      navigate('/login');
      return;
    }
    toast.error(err.response?.data?.message || 'Action failed');
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    setLoading(true);
    try {
      await addToCart(product.id);
      toast.success('Added to cart!');
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated()) {
      toast.error('Please login to add to wishlist');
      navigate('/login');
      return;
    }
    try {
      if (product.inWishlist) {
        await wishlistAPI.remove(product.id);
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.add(product.id);
        toast.success('Added to wishlist!');
      }
      await refreshWishlistCount();
    } catch (err) {
      handleAuthError(err);
    }
  };

  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <article className={`card group overflow-hidden bg-white border border-gray-100 hover:shadow-lg transition-shadow ${compact ? 'h-full' : ''}`}>
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          {!imgError && product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-gray-100" aria-label="No product image">
              <FiImage size={compact ? 32 : 48} />
              <span className="text-xs mt-2">No image</span>
            </div>
          )}
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-green-600 text-white text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-sm">
              {discount}% off
            </span>
          )}
          <button
            type="button"
            onClick={handleWishlist}
            className={`absolute top-2 right-2 p-1.5 rounded-full bg-white shadow hover:bg-red-50 transition ${product.inWishlist ? 'text-red-500' : 'text-gray-500'}`}
            aria-label={product.inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <FiHeart size={16} fill={product.inWishlist ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className={compact ? 'p-2.5' : 'p-4'}>
          {!compact && <p className="text-xs text-gray-500 uppercase truncate">{product.brand}</p>}
          <h3 className={`font-medium text-gray-800 line-clamp-2 leading-snug ${compact ? 'text-sm mt-0.5' : 'mt-1'}`}>
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mt-1">
            <span className="flex items-center gap-0.5 text-xs bg-green-700 text-white px-1.5 py-0.5 rounded-sm font-medium">
              <FiStar size={10} className="fill-white" />
              {product.rating}
            </span>
          </div>
          <div className="flex items-center justify-between mt-2 gap-2">
            <div className="min-w-0">
              <span className={`font-bold text-gray-900 ${compact ? 'text-sm' : 'text-lg'}`}>
                {formatPrice(product.effectivePrice)}
              </span>
              {product.discountPrice && (
                <span className="text-xs text-gray-400 line-through ml-1">{formatPrice(product.price)}</span>
              )}
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={loading || product.stock === 0}
              className="p-2 bg-primary-600 text-white rounded-sm hover:bg-primary-700 transition disabled:opacity-50 flex-shrink-0"
              aria-label={`Add ${product.name} to cart`}
            >
              <FiShoppingCart size={compact ? 16 : 18} />
            </button>
          </div>
          {product.stock === 0 && <p className="text-red-500 text-xs mt-1">Out of Stock</p>}
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;
