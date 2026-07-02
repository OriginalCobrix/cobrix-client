import { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import api from '../../services/api';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  useEffect(() => { api.get('/contact').then(res => setContacts(res.data.contacts)); }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Contact Messages</h1>
      <div className="space-y-4">
        {contacts.map(c => (
          <div key={c._id} className="glass-strong rounded-2xl p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-white/60">{c.email} • {c.phone || 'No phone'}</p>
              </div>
              <span className="text-xs text-white/40">{new Date(c.createdAt).toLocaleString()}</span>
            </div>
            <p className="text-white/80">{c.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}