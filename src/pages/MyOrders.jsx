import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Clock, CheckCircle, XCircle, AlertCircle, MessageSquare, DollarSign, Calendar, TrendingUp, RefreshCw } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      console.log('🔄 Fetching orders for user:', user?.email);
      
      const res = await api.get('/orders/my-orders');
      
      console.log('✅ Orders received:', res.data.orders?.length || 0);
      console.log('📦 Full response:', res.data);
      
      // Log each order's adminUpdates
      res.data.orders?.forEach((order, i) => {
        console.log(`\n📋 Order ${i + 1}: ${order.projectType}`);
        console.log(`   ID: ${order._id}`);
        console.log(`   Status: ${order.status}`);
        console.log(`   Progress: ${order.completionPercentage}%`);
        console.log(`   Admin Updates: ${order.adminUpdates?.length || 0}`);
        if (order.adminUpdates?.length > 0) {
          console.log('   📝 Updates:', order.adminUpdates);
        }
      });
      
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error('❌ Failed to load orders:', err);
      toast.error('Failed to load your orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status) => {
    const statusMap = {
      'pending': { label: 'Pending Review', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: Clock, progress: 0 },
      'reviewing': { label: 'Under Review', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: AlertCircle, progress: 5 },
      'approved': { label: 'Approved', color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: CheckCircle, progress: 10 },
      'working': { label: 'Work Started', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', icon: Package, progress: 25 },
      'in-progress': { label: 'In Progress', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', icon: Package, progress: 25 },
      'fifty-percent': { label: '50% Complete', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30', icon: TrendingUp, progress: 50 },
      'seventy-percent': { label: '70% Complete', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', icon: TrendingUp, progress: 70 },
      'ninety-percent': { label: '90% Complete', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30', icon: TrendingUp, progress: 90 },
      'testing': { label: 'Testing Phase', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30', icon: AlertCircle, progress: 95 },
      'completed': { label: 'Completed', color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: CheckCircle, progress: 100 },
      'delivered': { label: 'Delivered', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: CheckCircle, progress: 100 },
      'rejected': { label: 'Rejected', color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: XCircle, progress: 0 }
    };
    return statusMap[status] || statusMap['pending'];
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-white/60">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header with Refresh */}
          <div className="mb-12 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-5xl font-bold mb-4">
                My <span className="gradient-text">Orders</span>
              </h1>
              <p className="text-white/60">Track your project progress and admin updates</p>
            </div>
            <button
              onClick={loadOrders}
              className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/10 transition"
            >
              <RefreshCw size={16} /> Refresh
            </button>
          </div>

          {/* Debug Info (only in dev) */}
          {import.meta.env.DEV && (
            <div className="glass rounded-xl p-4 mb-6 text-sm">
              <p className="text-white/60 mb-2">🐛 Debug Info:</p>
              <p>Total Orders: <span className="text-blue-400">{orders.length}</span></p>
              <p>Logged in as: <span className="text-blue-400">{user?.email}</span></p>
              <p>Open browser console (F12) for detailed logs</p>
            </div>
          )}

          {/* Empty State */}
          {orders.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <Package size={64} className="mx-auto text-white/20 mb-4" />
              <h3 className="text-2xl font-bold mb-2">No Orders Yet</h3>
              <p className="text-white/60 mb-6">You haven't placed any orders yet</p>
              <Link
                to="/order"
                className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Start Your First Project
              </Link>
            </div>
          ) : (
            /* Orders List */
            <div className="space-y-4">
              {orders.map((order) => {
                const statusInfo = getStatusInfo(order.status);
                const StatusIcon = statusInfo.icon;
                const updateCount = order.adminUpdates?.length || 0;
                
                return (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.01 }}
                    className="glass-strong rounded-2xl p-6 hover:border-blue-500/30 transition-all cursor-pointer"
                    onClick={() => setSelectedOrder(order)}
                  >
                    {/* Order Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-xl font-bold">{order.projectType}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusInfo.color} flex items-center gap-1`}>
                            <StatusIcon size={12} />
                            {statusInfo.label}
                          </span>
                        </div>
                        <p className="text-white/60 text-sm mb-3 line-clamp-2">
                          {order.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-white/50 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Package size={12} />
                            Order #{order._id.slice(-6)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white/60 flex items-center gap-1">
                          <TrendingUp size={14} />
                          Progress
                        </span>
                        <span className="font-semibold gradient-text">
                          {order.completionPercentage || 0}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${order.completionPercentage || 0}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                        />
                      </div>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10 flex-wrap gap-3">
                      <div className="flex items-center gap-4 text-sm flex-wrap">
                        <div className="flex items-center gap-2">
                          <DollarSign size={14} className={order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'} />
                          <span className={order.paymentStatus === 'paid' ? 'text-green-400' : order.paymentStatus === 'partial' ? 'text-yellow-400' : 'text-white/60'}>
                            {order.paymentStatus === 'paid' ? 'Paid' : order.paymentStatus === 'partial' ? 'Partial' : 'Unpaid'}
                          </span>
                        </div>
                        
                        {/* ✅ UPDATE COUNT - Always visible */}
                        <div className={`flex items-center gap-2 ${updateCount > 0 ? 'text-blue-400' : 'text-white/40'}`}>
                          <MessageSquare size={14} />
                          <span className="font-medium">
                            {updateCount} update{updateCount !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                      <button className="text-blue-400 text-sm hover:underline flex items-center gap-1">
                        View Details →
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Order Detail Modal */}
        <AnimatePresence>
          {selectedOrder && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
              onClick={() => setSelectedOrder(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="glass-strong rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-auto"
                onClick={e => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">{selectedOrder.projectType}</h2>
                    <p className="text-white/60">Order #{selectedOrder._id.slice(-6)}</p>
                  </div>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition"
                  >
                    ✕
                  </button>
                </div>

                {/* Status & Progress Section */}
                <div className="glass rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                    <div>
                      <p className="text-sm text-white/60 mb-1">Current Status</p>
                      <p className="text-2xl font-bold">{getStatusInfo(selectedOrder.status).label}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white/60 mb-1">Progress</p>
                      <p className="text-4xl font-bold gradient-text">
                        {selectedOrder.completionPercentage || 0}%
                      </p>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedOrder.completionPercentage || 0}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                    />
                  </div>
                </div>

                {/* Project Details Grid */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="glass rounded-xl p-4">
                    <p className="text-sm text-white/60 mb-1">Budget</p>
                    <p className="font-semibold text-lg">{selectedOrder.budget}</p>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <p className="text-sm text-white/60 mb-1">Payment Status</p>
                    <p className={`font-semibold text-lg ${
                      selectedOrder.paymentStatus === 'paid' ? 'text-green-400' : 
                      selectedOrder.paymentStatus === 'partial' ? 'text-yellow-400' : 'text-white/80'
                    }`}>
                      {selectedOrder.paymentStatus === 'paid' ? 'Paid' : 
                       selectedOrder.paymentStatus === 'partial' ? `Partial ($${selectedOrder.paymentAmount})` : 'Unpaid'}
                    </p>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <p className="text-sm text-white/60 mb-1">Delivery Time</p>
                    <p className="font-semibold">{selectedOrder.deliveryTime}</p>
                  </div>
                  <div className="glass rounded-xl p-4">
                    <p className="text-sm text-white/60 mb-1">Order Date</p>
                    <p className="font-semibold">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Project Description */}
                <div className="glass rounded-xl p-4 mb-6">
                  <p className="text-sm text-white/60 mb-2">Project Description</p>
                  <p className="text-white/80">{selectedOrder.description}</p>
                  {selectedOrder.features && selectedOrder.features.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm text-white/60 mb-2">Required Features</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedOrder.features.map((f, i) => (
                          <span key={i} className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-400">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* ✅ ADMIN UPDATES TIMELINE - KEY SECTION */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <MessageSquare size={20} className="text-blue-400" />
                    Admin Updates ({selectedOrder.adminUpdates?.length || 0})
                  </h3>
                  
                  {selectedOrder.adminUpdates && selectedOrder.adminUpdates.length > 0 ? (
                    <div className="space-y-3">
                      {selectedOrder.adminUpdates.slice().reverse().map((update, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="glass rounded-xl p-4 border-l-4 border-blue-500"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                              <MessageSquare size={16} />
                            </div>
                            <div className="flex-1">
                              <p className="text-white/90 mb-2">{update.message}</p>
                              <div className="flex items-center gap-3 text-xs text-white/40 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <Calendar size={10} />
                                  {new Date(update.timestamp).toLocaleString()}
                                </span>
                                {update.status && (
                                  <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400">
                                    {getStatusInfo(update.status).label}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="glass rounded-xl p-6 text-center">
                      <MessageSquare size={32} className="mx-auto text-white/20 mb-2" />
                      <p className="text-white/60">No updates from admin yet</p>
                      <p className="text-sm text-white/40 mt-1">Check back later for project updates</p>
                    </div>
                  )}
                </div>

                {/* Admin Notes */}
                {selectedOrder.notes && (
                  <div className="glass rounded-xl p-4 mb-6 border-l-4 border-purple-500">
                    <p className="text-sm text-white/60 mb-2 flex items-center gap-2">
                      <MessageSquare size={14} className="text-purple-400" />
                      Admin Notes
                    </p>
                    <p className="text-white/80">{selectedOrder.notes}</p>
                  </div>
                )}

                {/* Close Button */}
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}