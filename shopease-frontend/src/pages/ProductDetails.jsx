import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiStar, FiHeart, FiShoppingCart, FiMinus, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { productAPI, wishlistAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { addToCart, refreshWishlistCount } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getById(id).then((res) => {
      setProduct(res.data.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated()) { toast.error('Please login first'); return; }
    try {
      await addToCart(product.id, quantity);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated()) { toast.error('Please login first'); return; }
    try {
      if (product.inWishlist) {
        await wishlistAPI.remove(product.id);
        setProduct({ ...product, inWishlist: false });
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.add(product.id);
        setProduct({ ...product, inWishlist: true });
        toast.success('Added to wishlist!');
      }
      await refreshWishlistCount();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!product) return <p className="text-center py-12">Product not found</p>;

  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="card overflow-hidden">
          <img src={product.imageUrl || 'https://via.placeholder.com/500'} alt={product.name}
            className="w-full aspect-square object-cover" />
        </div>
        <div>
          <p className="text-sm text-gray-500 uppercase">{product.brand} · {product.categoryName}</p>
          <h1 className="text-3xl font-bold text-gray-800 mt-2">{product.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <FiStar className="text-yellow-400 fill-yellow-400" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-gray-400">|</span>
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-500'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-primary-600">{formatPrice(product.effectivePrice)}</span>
            {product.discountPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">{formatPrice(product.price)}</span>
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-bold">{discount}% OFF</span>
              </>
            )}
          </div>
          <p className="text-gray-600 mt-4 leading-relaxed">{product.description}</p>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center border rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-100"><FiMinus /></button>
                <span className="px-4 font-medium">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-3 hover:bg-gray-100"><FiPlus /></button>
              </div>
            </div>
          )}

          <div className="flex gap-4 mt-6">
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              className="btn-primary flex items-center gap-2 flex-1 justify-center">
              <FiShoppingCart /> Add to Cart
            </button>
            <button onClick={handleWishlist}
              className={`p-3 border rounded-lg hover:bg-red-50 transition ${product.inWishlist ? 'text-red-500 border-red-300' : 'text-gray-400'}`}>
              <FiHeart size={22} fill={product.inWishlist ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
