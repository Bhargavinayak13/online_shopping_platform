import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { wishlistAPI } from '../api/services';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { refreshWishlistCount } = useCart();

  useEffect(() => { fetchWishlist(); }, []);

  const fetchWishlist = async () => {
    try {
      const { data } = await wishlistAPI.get();
      setItems(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await wishlistAPI.remove(id);
      setItems(items.filter((i) => i.id !== id));
      await refreshWishlistCount();
      toast.success('Removed from wishlist');
    } catch {
      toast.error('Failed to remove');
    }
  };

  const handleMoveToCart = async (id) => {
    try {
      await wishlistAPI.moveToCart(id);
      setItems(items.filter((i) => i.id !== id));
      await refreshWishlistCount();
      toast.success('Moved to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  if (!items.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Wishlist ({items.length})</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="card p-4 flex gap-4">
            <Link to={`/products/${item.id}`}>
              <img src={item.imageUrl || 'https://via.placeholder.com/100'} alt={item.name}
                className="w-24 h-24 object-cover rounded-lg" />
            </Link>
            <div className="flex-1">
              <Link to={`/products/${item.id}`} className="font-semibold hover:text-primary-600">{item.name}</Link>
              <p className="text-primary-600 font-bold mt-1">{formatPrice(item.effectivePrice)}</p>
              <div className="flex gap-2 mt-3">
                <button onClick={() => handleMoveToCart(item.id)} className="btn-primary text-xs flex items-center gap-1">
                  <FiShoppingCart size={14} /> Move to Cart
                </button>
                <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700 p-2">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
