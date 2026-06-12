import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { userAPI } from '../api/services';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState({ firstName: '', lastName: '', phone: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState({ fullName: '', phone: '', addressLine: '', city: '', state: '', pincode: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    userAPI.getProfile().then((res) => {
      const p = res.data.data;
      setProfile({ firstName: p.firstName, lastName: p.lastName, phone: p.phone });
    });
    fetchAddresses();
  }, []);

  const fetchAddresses = () => {
    userAPI.getAddresses().then((res) => setAddresses(res.data.data));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await userAPI.updateProfile(profile);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await userAPI.changePassword(passwords);
      toast.success('Password changed');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      await userAPI.addAddress(addressForm);
      toast.success('Address added');
      setAddressForm({ fullName: '', phone: '', addressLine: '', city: '', state: '', pincode: '' });
      fetchAddresses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'password', label: 'Change Password' },
    { id: 'addresses', label: 'Addresses' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">My Profile</h1>
      <p className="text-gray-500 mb-6">{user?.email}</p>

      <div className="flex gap-4 mb-6 border-b">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`pb-2 font-medium ${tab === t.id ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <form onSubmit={handleUpdateProfile} className="card p-6 space-y-4 max-w-md">
          <div>
            <label className="text-sm font-medium">First Name</label>
            <input value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} className="input-field mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Last Name</label>
            <input value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} className="input-field mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Phone</label>
            <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="input-field mt-1" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? <LoadingSpinner size="sm" /> : 'Save Changes'}
          </button>
        </form>
      )}

      {tab === 'password' && (
        <form onSubmit={handleChangePassword} className="card p-6 space-y-4 max-w-md">
          {['currentPassword', 'newPassword', 'confirmPassword'].map((f) => (
            <div key={f}>
              <label className="text-sm font-medium capitalize">{f.replace(/([A-Z])/g, ' $1')}</label>
              <input type="password" value={passwords[f]} onChange={(e) => setPasswords({ ...passwords, [f]: e.target.value })} className="input-field mt-1" />
            </div>
          ))}
          <button type="submit" disabled={loading} className="btn-primary">Change Password</button>
        </form>
      )}

      {tab === 'addresses' && (
        <div className="space-y-6">
          {addresses.map((addr) => (
            <div key={addr.id} className="card p-4">
              <p className="font-semibold">{addr.fullName}</p>
              <p className="text-sm text-gray-600">{addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}</p>
              <p className="text-sm text-gray-500">{addr.phone}</p>
            </div>
          ))}
          <form onSubmit={handleAddAddress} className="card p-6 space-y-3">
            <h3 className="font-bold">Add New Address</h3>
            {['fullName', 'phone', 'addressLine', 'city', 'state', 'pincode'].map((f) => (
              <input key={f} placeholder={f.replace(/([A-Z])/g, ' $1')} value={addressForm[f]}
                onChange={(e) => setAddressForm({ ...addressForm, [f]: e.target.value })} className="input-field" required />
            ))}
            <button type="submit" className="btn-primary">Add Address</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Profile;
