import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminAPI, productAPI, categoryAPI } from '../api/services';
import { formatPrice } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiUsers, FiPackage, FiShoppingBag, FiDollarSign } from 'react-icons/fi';

const AdminDashboard = () => {
  const [tab, setTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', discountPrice: '', categoryId: '', brand: '', stock: '', imageUrl: '',
  });
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
  const [editProductId, setEditProductId] = useState(null);

  useEffect(() => { loadDashboard(); }, []);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [dash, usersRes, ordersRes, productsRes, catsRes] = await Promise.all([
        adminAPI.getDashboard(),
        adminAPI.getUsers(),
        adminAPI.getOrders(),
        productAPI.getAll({ page: 0, size: 50 }),
        categoryAPI.getAll(),
      ]);
      setDashboard(dash.data.data);
      setUsers(usersRes.data.data);
      setOrders(ordersRes.data.data);
      setProducts(productsRes.data.data.content);
      setCategories(catsRes.data.data);
    } catch (err) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...productForm,
      price: parseFloat(productForm.price),
      discountPrice: productForm.discountPrice ? parseFloat(productForm.discountPrice) : null,
      categoryId: parseInt(productForm.categoryId),
      stock: parseInt(productForm.stock),
    };
    try {
      if (editProductId) {
        await productAPI.update(editProductId, data);
        toast.success('Product updated');
      } else {
        await productAPI.create(data);
        toast.success('Product created');
      }
      setProductForm({ name: '', description: '', price: '', discountPrice: '', categoryId: '', brand: '', stock: '', imageUrl: '' });
      setEditProductId(null);
      loadDashboard();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await productAPI.delete(id);
    toast.success('Product deleted');
    loadDashboard();
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      await categoryAPI.create(categoryForm);
      toast.success('Category created');
      setCategoryForm({ name: '', description: '' });
      loadDashboard();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleBlockUser = async (id, block) => {
    try {
      if (block) await adminAPI.blockUser(id);
      else await adminAPI.unblockUser(id);
      toast.success(block ? 'User blocked' : 'User unblocked');
      loadDashboard();
    } catch {
      toast.error('Action failed');
    }
  };

  const handleUpdateOrderStatus = async (id, status) => {
    try {
      await adminAPI.updateOrderStatus(id, status);
      toast.success('Status updated');
      loadDashboard();
    } catch {
      toast.error('Update failed');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  const tabs = ['dashboard', 'products', 'categories', 'orders', 'users'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg capitalize font-medium ${tab === t ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'dashboard' && dashboard && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: dashboard.totalUsers, icon: FiUsers, color: 'bg-blue-500' },
            { label: 'Total Products', value: dashboard.totalProducts, icon: FiPackage, color: 'bg-green-500' },
            { label: 'Total Orders', value: dashboard.totalOrders, icon: FiShoppingBag, color: 'bg-purple-500' },
            { label: 'Revenue', value: formatPrice(dashboard.totalRevenue), icon: FiDollarSign, color: 'bg-accent' },
          ].map((stat) => (
            <div key={stat.label} className="card p-6">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white mb-3`}>
                <stat.icon size={24} />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'products' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <form onSubmit={handleProductSubmit} className="card p-6 space-y-3">
            <h3 className="font-bold">{editProductId ? 'Edit Product' : 'Add Product'}</h3>
            {['name', 'description', 'price', 'discountPrice', 'brand', 'stock', 'imageUrl'].map((f) => (
              <input key={f} placeholder={f} value={productForm[f]}
                onChange={(e) => setProductForm({ ...productForm, [f]: e.target.value })} className="input-field" required={['name', 'price', 'stock'].includes(f)} />
            ))}
            <select value={productForm.categoryId} onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })} className="input-field" required>
              <option value="">Select Category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button type="submit" className="btn-primary w-full">{editProductId ? 'Update' : 'Create'} Product</button>
          </form>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {products.map((p) => (
              <div key={p.id} className="card p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-500">{formatPrice(p.effectivePrice)} · Stock: {p.stock}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditProductId(p.id); setProductForm({ name: p.name, description: p.description || '', price: p.price, discountPrice: p.discountPrice || '', categoryId: p.categoryId, brand: p.brand || '', stock: p.stock, imageUrl: p.imageUrl || '' }); }} className="btn-secondary text-xs">Edit</button>
                  <button onClick={() => handleDeleteProduct(p.id)} className="btn-danger text-xs">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'categories' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <form onSubmit={handleCategorySubmit} className="card p-6 space-y-3">
            <h3 className="font-bold">Add Category</h3>
            <input placeholder="Name" value={categoryForm.name} onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })} className="input-field" required />
            <input placeholder="Description" value={categoryForm.description} onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })} className="input-field" />
            <button type="submit" className="btn-primary w-full">Create Category</button>
          </form>
          <div className="space-y-2">
            {categories.map((c) => (
              <div key={c.id} className="card p-4">
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-gray-500">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-4 flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="font-bold">#{order.orderNumber}</p>
                <p className="text-sm">{formatPrice(order.grandTotal)} · {order.status}</p>
              </div>
              <select value={order.status} onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)} className="input-field w-auto">
                {['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u.id} className="card p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{u.firstName} {u.lastName}</p>
                <p className="text-sm text-gray-500">{u.email} · {u.role}</p>
              </div>
              {u.role !== 'ROLE_ADMIN' && (
                <button onClick={() => handleBlockUser(u.id, u.isActive)} className={u.isActive ? 'btn-danger text-xs' : 'btn-primary text-xs'}>
                  {u.isActive ? 'Block' : 'Unblock'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
