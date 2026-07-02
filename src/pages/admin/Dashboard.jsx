import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, CheckCircle, Clock, DollarSign, Users, Mail } from 'lucide-react';
import api from '../../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/stats').then(res => setStats(res.data.stats)).catch(() => {});
  }, []);

  if (!stats) return <div className="flex items-center justify-center h-full"><div className="animate-spin w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full" /></div>;

  const cards = [
    { icon: ShoppingCart, label: 'Total Orders', value: stats.totalOrders, color: 'from-blue-500 to-cyan-500' },
    { icon: Clock, label: 'Active Orders', value: stats.activeOrders, color: 'from-yellow-500 to-orange-500' },
    { icon: CheckCircle, label: 'Completed', value: stats.completedOrders, color: 'from-green-500 to-emerald-500' },
    { icon: DollarSign, label: 'Pending Payments', value: stats.pendingPayments, color: 'from-red-500 to-pink-500' },
    { icon: DollarSign, label: 'Received Payments', value: `$${stats.receivedPayments}`, color: 'from-purple-500 to-pink-500' },
    { icon: Users, label: 'Total Users', value: stats.totalUsers, color: 'from-indigo-500 to-purple-500' },
    { icon: Mail, label: 'Contacts', value: stats.totalContacts, color: 'from-teal-500 to-cyan-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-strong rounded-2xl p-6">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
              <card.icon size={22} />
            </div>
            <p className="text-white/50 text-sm mb-1">{card.label}</p>
            <p className="text-3xl font-bold">{card.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}