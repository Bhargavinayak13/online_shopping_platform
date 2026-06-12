import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { orderAPI } from '../api/services';
import { formatPrice } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  SHIPPED: 'bg-purple-100 text-purple-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getAll().then((res) => {
      setOrders(res.data.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this order?')) return;
    try {
      const { data } = await orderAPI.cancel(id);
      setOrders(orders.map((o) => o.id === id ? data.data : o));
      toast.success('Order cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot cancel');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  if (!orders.length) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4">No orders yet</h2>
        <a href="/products" className="btn-primary">Start Shopping</a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="card p-6">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <div>
                <p className="font-bold text-gray-800">#{order.orderNumber}</p>
                <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                {order.status}
              </span>
            </div>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.productName} x{item.quantity}</span>
                  <span>{formatPrice(item.totalPrice)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t">
              <span className="font-bold">Total: {formatPrice(order.grandTotal)}</span>
              {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                <button onClick={() => handleCancel(order.id)} className="btn-danger text-sm">Cancel Order</button>
              )}
            </div>
            {order.shippingAddress && (
              <p className="text-sm text-gray-500 mt-2">
                📍 {order.shippingAddress}, {order.shippingCity}, {order.shippingState} - {order.shippingPincode}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
