import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import ParticleField from '../three/ParticleField';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      toast.success('Message sent!');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) { toast.error('Failed to send'); }
    finally { setLoading(false); }
  };

  return (
    <div className="pt-32 pb-20 relative">
      <div className="absolute inset-0 opacity-30"><ParticleField /></div>
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Get in <span className="gradient-text">Touch</span></h1>
          <p className="text-xl text-white/60">Let's discuss your next big idea</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {[
              { icon: Mail, label: 'Email', value: 'hello@nexora.studio' },
              { icon: Phone, label: 'Phone', value: '+92 300 0000000' },
              { icon: MapPin, label: 'Location', value: 'Global / Remote' },
            ].map((item, i) => (
              <div key={i} className="glass-strong rounded-2xl p-6 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <item.icon size={24} />
                </div>
                <div>
                  <p className="text-white/50 text-sm">{item.label}</p>
                  <p className="font-semibold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 space-y-4">
            <input placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none" />
            <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none" />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none" />
            <textarea placeholder="Your Message" rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none resize-none" />
            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-blue-500/50 transition disabled:opacity-50">
              {loading ? 'Sending...' : <><Send size={18} /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}