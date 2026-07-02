import { useState, useEffect } from 'react';
import { Check, Trash2, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const load = () => api.get('/feedback/all').then(res => setFeedbacks(res.data.feedbacks));
  useEffect(() => { load(); }, []);

  const toggleApprove = async (id, approved) => {
    await api.put(`/feedback/${id}`, { approved });
    toast.success('Updated');
    load();
  };

  const remove = async (id) => {
    if (!confirm('Delete?')) return;
    await api.delete(`/feedback/${id}`);
    toast.success('Deleted');
    load();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Feedback Management</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {feedbacks.map(f => (
          <div key={f._id} className="glass-strong rounded-2xl p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold">{f.name}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(f.rating)].map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs ${f.approved ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {f.approved ? 'Approved' : 'Pending'}
              </span>
            </div>
            <p className="text-white/70 text-sm mb-4">"{f.message}"</p>
            <div className="flex gap-2">
              <button onClick={() => toggleApprove(f._id, !f.approved)} className="flex-1 py-2 rounded-lg bg-green-500/20 text-green-400 text-sm flex items-center justify-center gap-1">
                <Check size={14} /> {f.approved ? 'Unapprove' : 'Approve'}
              </button>
              <button onClick={() => remove(f._id)} className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}