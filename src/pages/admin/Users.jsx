import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  useEffect(() => { api.get('/admin/users').then(res => setUsers(res.data.users)); }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Users Management</h1>
      <div className="glass-strong rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="text-left p-4 text-sm">Name</th>
              <th className="text-left p-4 text-sm">Email</th>
              <th className="text-left p-4 text-sm">Role</th>
              <th className="text-left p-4 text-sm">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} className="border-t border-white/5">
                <td className="p-4 font-semibold">{u.name}</td>
                <td className="p-4 text-sm">{u.email}</td>
                <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs ${u.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>{u.role}</span></td>
                <td className="p-4 text-sm text-white/60">{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}