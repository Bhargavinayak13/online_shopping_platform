import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI, paymentAPI } from '../api/services';
import { validatePhone, validatePincode, formatPrice } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';

const Checkout = () => {
  const { cart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: `${user?.firstName || ''} ${user?.lastName || ''}`.trim(),
    phone: user?.phone || '',
    address: '', city: '', state: '', pincode: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Required';
    if (!form.phone || !validatePhone(form.phone)) errs.phone = 'Invalid phone';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.state.trim()) errs.state = 'Required';
    if (!form.pincode || !validatePincode(form.pincode)) errs.pincode = 'Invalid pincode';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRazorpayPayment = async (orderId, paymentData) => {
    const options = {
      key: paymentData.keyId,
      amount: paymentData.amount * 100,
      currency: paymentData.currency,
      name: 'ShopEase',
      description: 'Order Payment',
      order_id: paymentData.razorpayOrderId,
      handler: async (response) => {
        try {
          await paymentAPI.verify({
            orderId,
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });
          toast.success('Payment successful! Order confirmed.');
          navigate('/orders');
        } catch {
          toast.error('Payment verification failed');
        }
      },
      prefill: { name: form.fullName, email: user?.email, contact: form.phone },
      theme: { color: '#2563eb' },
      modal: { ondismiss: () => toast.error('Payment cancelled') },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', () => toast.error('Payment failed. Please try again.'));
    rzp.open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { data: orderRes } = await orderAPI.create(form);
      const order = orderRes.data;
      const { data: payRes } = await paymentAPI.create(order.id);
      await handleRazorpayPayment(order.id, payRes.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.items?.length) {
    return (
      <div className="text-center py-16">
        <p className="text-xl mb-4">Your cart is empty</p>
        <button onClick={() => navigate('/products')} className="btn-primary">Shop Now</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 card p-6 space-y-4">
          <h2 className="text-xl font-bold">Shipping Address</h2>
          {['fullName', 'phone', 'address', 'city', 'state', 'pincode'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium capitalize mb-1">
                {field === 'pincode' ? 'Pincode' : field.replace(/([A-Z])/g, ' $1')}
              </label>
              <input
                type="text"
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="input-field"
              />
              {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
            </div>
          ))}
          <button type="submit" disabled={loading} className="btn-primary w-full flex justify-center">
            {loading ? <LoadingSpinner size="sm" /> : `Pay ${formatPrice(cart.grandTotal)}`}
          </button>
        </form>

        <div className="card p-6 h-fit">
          <h3 className="font-bold mb-4">Order Summary</h3>
          {cart.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm py-2 border-b">
              <span>{item.productName} x{item.quantity}</span>
              <span>{formatPrice(item.totalPrice)}</span>
            </div>
          ))}
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span><span className="text-primary-600">{formatPrice(cart.grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
