import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Clock, DollarSign, MessageSquare, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = () => api.get('/orders').then(res => setOrders(res.data.orders));
  useEffect(() => { load(); }, []);

  const update = async (id, data) => {
    try {
      await api.put(`/orders/${id}`, data);
      toast.success('Order updated & customer notified');
      load();
      setSelected(null);
    } catch (err) { toast.error('Update failed'); }
  };

  const statusColors = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    reviewing: 'bg-blue-500/20 text-blue-400',
    approved: 'bg-green-500/20 text-green-400',
    working: 'bg-purple-500/20 text-purple-400',
    'in-progress': 'bg-purple-500/20 text-purple-400',
    'fifty-percent': 'bg-indigo-500/20 text-indigo-400',
    'seventy-percent': 'bg-cyan-500/20 text-cyan-400',
    'ninety-percent': 'bg-teal-500/20 text-teal-400',
    testing: 'bg-orange-500/20 text-orange-400',
    completed: 'bg-green-500/20 text-green-400',
    delivered: 'bg-emerald-500/20 text-emerald-400',
    rejected: 'bg-red-500/20 text-red-400'
  };

  const statusLabels = {
    pending: 'Pending',
    reviewing: 'Reviewing',
    approved: 'Approved',
    working: 'Work Started',
    'in-progress': 'In Progress',
    'fifty-percent': '50% Done',
    'seventy-percent': '70% Done',
    'ninety-percent': '90% Done',
    testing: 'Testing',
    completed: 'Completed',
    delivered: 'Delivered',
    rejected: 'Rejected'
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Orders Management</h1>
      <div className="glass-strong rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left p-4 text-sm">Customer</th>
                <th className="text-left p-4 text-sm">Project</th>
                <th className="text-left p-4 text-sm">Status</th>
                <th className="text-left p-4 text-sm">Progress</th>
                <th className="text-left p-4 text-sm">Payment</th>
                <th className="text-left p-4 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} className="border-t border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    <div className="font-semibold">{order.customerName}</div>
                    <div className="text-xs text-white/50">{order.email}</div>
                  </td>
                  <td className="p-4 text-sm">{order.projectType}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${statusColors[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                          style={{ width: `${order.completionPercentage}%` }}
                        />
                      </div>
                      <span className="text-xs">{order.completionPercentage}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs ${order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => setSelected(order)}
                      className="px-4 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 text-sm"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setSelected(null)}>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="glass-strong rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-auto"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6">Manage Order</h2>
            
            <div className="space-y-6">
              {/* Customer Info */}
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold mb-3">Customer Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-white/50">Name</p><p className="font-semibold">{selected.customerName}</p></div>
                  <div><p className="text-white/50">Email</p><p>{selected.email}</p></div>
                  <div><p className="text-white/50">Phone</p><p>{selected.phone}</p></div>
                  <div><p className="text-white/50">Company</p><p>{selected.companyName || 'N/A'}</p></div>
                </div>
              </div>

              {/* Project Info */}
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold mb-3">Project Details</h3>
                <p className="text-sm text-white/80 mb-3">{selected.description}</p>
                <div className="flex flex-wrap gap-2">
                  {selected.features?.map(f => <span key={f} className="text-xs px-2 py-1 rounded-full bg-white/5">{f}</span>)}
                </div>
              </div>

              {/* Status Update */}
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold mb-3">Update Status</h3>
                <select
                  id="status"
                  defaultValue={selected.status}
                  className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none mb-4"
                >
                  <option className="bg-black" value="pending">Pending Review</option>
                  <option className="bg-black" value="reviewing">Under Review</option>
                  <option className="bg-black" value="approved">Approved</option>
                  <option className="bg-black" value="working">Work Started</option>
                  <option className="bg-black" value="fifty-percent">50% Complete</option>
                  <option className="bg-black" value="seventy-percent">70% Complete</option>
                  <option className="bg-black" value="ninety-percent">90% Complete</option>
                  <option className="bg-black" value="testing">Testing Phase</option>
                  <option className="bg-black" value="completed">Completed</option>
                  <option className="bg-black" value="delivered">Delivered</option>
                  <option className="bg-black" value="rejected">Rejected</option>
                </select>

                <label className="block text-sm mb-2">Message to Customer (will be emailed)</label>
                <textarea
                  id="adminMessage"
                  rows="3"
                  placeholder="E.g., We've started working on your project. Expected completion in 2 weeks..."
                  className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none mb-4"
                />

                <label className="block text-sm mb-2">Internal Notes (not shown to customer)</label>
                <textarea
                  id="notes"
                  defaultValue={selected.notes}
                  rows="2"
                  placeholder="Internal notes..."
                  className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none"
                />
              </div>

              {/* Payment */}
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold mb-3">Payment</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Status</label>
                    <select id="paymentStatus" defaultValue={selected.paymentStatus} className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none">
                      <option className="bg-black" value="unpaid">Unpaid</option>
                      <option className="bg-black" value="partial">Partial</option>
                      <option className="bg-black" value="paid">Paid</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Amount ($)</label>
                    <input
                      id="paymentAmount"
                      type="number"
                      defaultValue={selected.paymentAmount}
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Update History */}
              {selected.adminUpdates && selected.adminUpdates.length > 0 && (
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold mb-3">Update History</h3>
                  <div className="space-y-2 max-h-40 overflow-auto">
                    {selected.adminUpdates.slice().reverse().map((update, i) => (
                      <div key={i} className="text-sm p-2 bg-white/5 rounded">
                        <p className="text-white/80">{update.message}</p>
                        <p className="text-xs text-white/40">{new Date(update.timestamp).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => update(selected._id, {
                    status: document.getElementById('status').value,
                    adminMessage: document.getElementById('adminMessage').value,
                    notes: document.getElementById('notes').value,
                    paymentStatus: document.getElementById('paymentStatus').value,
                    paymentAmount: Number(document.getElementById('paymentAmount').value)
                  })}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Update & Notify Customer
                </button>
                <button onClick={() => setSelected(null)} className="px-6 py-3 rounded-xl glass">
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}