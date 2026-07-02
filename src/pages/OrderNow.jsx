import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Lock, LogIn, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function OrderNow() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    customerName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    companyName: user?.company || '',
    projectType: 'Web Development',
    description: '',
    features: '',
    budget: '$5,000 - $10,000',
    deliveryTime: '1-2 Months'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/orders', {
        ...form,
        features: form.features.split(',').map(f => f.trim()).filter(Boolean)
      });
      setSuccess(true);
      toast.success('Order submitted successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit order');
    } finally {
      setLoading(false);
    }
  };

  // Success state
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-strong rounded-3xl p-12 text-center max-w-md"
        >
          <CheckCircle size={64} className="text-green-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Order Received!</h2>
          <p className="text-white/60 mb-6">
            We'll contact you within 24 hours to discuss your project.
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  // Fallback: If somehow accessed without auth (shouldn't happen with route protection)
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-3xl p-12 text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
            <Lock size={36} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Login Required</h2>
          <p className="text-white/60 mb-8">
            Please login or create an account to place an order.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold"
            >
              <LogIn size={18} /> Login
            </Link>
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 py-3 rounded-xl glass border border-white/20 font-semibold"
            >
              <UserPlus size={18} /> Create Account
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Welcome message */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm">Welcome back, {user.name}!</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
            Start Your <span className="gradient-text">Project</span>
          </h1>
          <p className="text-center text-white/60 mb-12">
            Tell us about your vision and we'll make it real
          </p>

          <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-8 md:p-12 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">Full Name *</label>
                <input
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Phone *</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Company</label>
                <input
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Project Type *</label>
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
              >
                <option className="bg-black">Web Development</option>
                <option className="bg-black">UI/UX Design</option>
                <option className="bg-black">Full Stack Development</option>
                <option className="bg-black">AI Solutions</option>
                <option className="bg-black">Mobile Development</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Project Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition resize-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Required Features (comma separated)</label>
              <input
                name="features"
                value={form.features}
                onChange={handleChange}
                placeholder="Authentication, Payment, Dashboard..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">Budget *</label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                >
                  <option className="bg-black">$1,000 - $5,000</option>
                  <option className="bg-black">$5,000 - $10,000</option>
                  <option className="bg-black">$10,000 - $25,000</option>
                  <option className="bg-black">$25,000 - $50,000</option>
                  <option className="bg-black">$50,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm mb-2">Delivery Time *</label>
                <select
                  name="deliveryTime"
                  value={form.deliveryTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                >
                  <option className="bg-black">2-4 Weeks</option>
                  <option className="bg-black">1-2 Months</option>
                  <option className="bg-black">3-6 Months</option>
                  <option className="bg-black">6+ Months</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-blue-500/50 transition-all disabled:opacity-50"
            >
              {loading ? 'Submitting...' : (
                <>
                  <Send size={18} /> Submit Project Request
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}