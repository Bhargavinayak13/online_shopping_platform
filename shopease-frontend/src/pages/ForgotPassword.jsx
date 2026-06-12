import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authAPI } from '../api/services';
import { validateEmail } from '../utils/validation';
import LoadingSpinner from '../components/LoadingSpinner';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError('Email is required'); return; }
    if (!validateEmail(email)) { setError('Invalid email format'); return; }
    setLoading(true);
    try {
      const { data } = await authAPI.forgotPassword(email);
      setResetToken(data.data.resetToken);
      toast.success('Reset token generated! Use it on the reset password page.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to process request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="card w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Forgot Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} className="input-field" />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full flex justify-center">
            {loading ? <LoadingSpinner size="sm" /> : 'Send Reset Link'}
          </button>
        </form>
        {resetToken && (
          <div className="mt-4 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-700">Reset Token (for demo):</p>
            <p className="font-mono text-xs break-all mt-1">{resetToken}</p>
            <Link to={`/reset-password?token=${resetToken}`} className="text-primary-600 text-sm mt-2 inline-block hover:underline">
              Go to Reset Password →
            </Link>
          </div>
        )}
        <p className="text-center text-sm mt-6">
          <Link to="/login" className="text-primary-600 hover:underline">Back to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
