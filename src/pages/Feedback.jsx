import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 5, message: '' });

  useEffect(() => {
    api.get('/feedback').then(res => setFeedbacks(res.data.feedbacks)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/feedback', form);
      toast.success('Thanks for your feedback!');
      setForm({ name: '', rating: 5, message: '' });
      const res = await api.get('/feedback');
      setFeedbacks(res.data.feedbacks);
    } catch (err) { toast.error('Failed to submit'); }
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Client <span className="gradient-text">Feedback</span></h1>
          <p className="text-xl text-white/60">Share your experience with us</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 space-y-4">
            <h3 className="text-2xl font-bold mb-4">Leave Feedback</h3>
            <input placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none" />
            <div>
              <label className="block text-sm mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(n => (
                  <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })}>
                    <Star size={28} className={n <= form.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/30'} />
                  </button>
                ))}
              </div>
            </div>
            <textarea placeholder="Your Feedback" rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none resize-none" />
            <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold flex items-center justify-center gap-2">
              <Send size={18} /> Submit
            </button>
          </form>

          <div className="glass-strong rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Why Feedback Matters</h3>
            <p className="text-white/60 mb-4">Your feedback helps us improve and serves as inspiration for future projects. We read every message and appreciate your time.</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3"><Star className="text-yellow-400" size={20} /> Help us improve our services</div>
              <div className="flex items-center gap-3"><Star className="text-yellow-400" size={20} /> Inspire our team</div>
              <div className="flex items-center gap-3"><Star className="text-yellow-400" size={20} /> Build community trust</div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-8">What Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {feedbacks.length === 0 ? (
            <p className="text-white/50 col-span-3 text-center py-12">No approved feedback yet. Be the first!</p>
          ) : feedbacks.map((f, i) => (
            <motion.div key={f._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-strong rounded-2xl p-6">
              <div className="flex gap-1 mb-3">
                {[...Array(f.rating)].map((_, j) => <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-white/80 mb-4">"{f.message}"</p>
              <p className="font-semibold text-sm">— {f.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}