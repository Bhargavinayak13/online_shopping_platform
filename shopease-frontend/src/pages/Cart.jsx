import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
  const { cart, loading, updateQuantity, removeFromCart } = useCart();

  const handleUpdate = async (productId, qty) => {
    try {
      await updateQuantity(productId, qty);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      toast.success('Item removed');
    } catch (err) {
      toast.error('Remove failed');
    }
  };

  if (loading && !cart) return <LoadingSpinner fullScreen />;

  if (!cart?.items?.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
        <Link to="/products" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart ({cart.itemCount} items)</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div key={item.id} className="card p-4 flex gap-4">
              <img src={item.imageUrl || 'https://via.placeholder.com/100'} alt={item.productName}
                className="w-24 h-24 object-cover rounded-lg" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.productName}</h3>
                <p className="text-primary-600 font-bold mt-1">{formatPrice(item.effectivePrice)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border rounded">
                    <button onClick={() => handleUpdate(item.productId, item.quantity - 1)} className="p-2 hover:bg-gray-100"><FiMinus size={14} /></button>
                    <span className="px-3">{item.quantity}</span>
                    <button onClick={() => handleUpdate(item.productId, item.quantity + 1)} className="p-2 hover:bg-gray-100"><FiPlus size={14} /></button>
                  </div>
                  <button onClick={() => handleRemove(item.productId)} className="text-red-500 hover:text-red-700"><FiTrash2 /></button>
                </div>
              </div>
              <p className="font-bold text-gray-800">{formatPrice(item.totalPrice)}</p>
            </div>
          ))}
        </div>

        <div className="card p-6 h-fit sticky top-24">
          <h3 className="text-lg font-bold mb-4">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span></div>
            <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(cart.discount)}</span></div>
            <div className="flex justify-between"><span>Tax (18%)</span><span>{formatPrice(cart.tax)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{cart.deliveryCharges === 0 ? 'FREE' : formatPrice(cart.deliveryCharges)}</span></div>
            <hr className="my-2" />
            <div className="flex justify-between font-bold text-lg"><span>Grand Total</span><span className="text-primary-600">{formatPrice(cart.grandTotal)}</span></div>
          </div>
          <Link to="/checkout" className="btn-primary w-full mt-6 block text-center">Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
