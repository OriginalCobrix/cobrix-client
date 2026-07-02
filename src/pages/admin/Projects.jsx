import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, ExternalLink, Star, X, Image as ImageIcon, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

// Available founders
const FOUNDERS = [
  'Muhammad Subhan',
  'Muhammad Muneebuddin',
  'Muhammad Khizer',
  'Babar Ali Ashrafi'
];

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    tag: '',
    description: '',
    longDescription: '',
    liveUrl: '',
    githubUrl: '',
    mainImage: '',
    gallery: [],
    technologies: '',
    features: '',
    keywords: '',
    category: 'Web',
    status: 'completed',
    featured: false,
    founders: [],  // ✅ Changed to array
    stats: {
      users: '',
      uptime: '',
      rating: '',
      completedDate: ''
    }
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await api.get('/projects/admin/all');
      setProjects(res.data.projects);
    } catch (err) {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const projectData = {
        ...formData,
        rating: Number(formData.stats.rating) || 0
      };

      if (editingProject) {
        await api.put(`/projects/admin/update/${editingProject._id}`, projectData);
        toast.success('Project updated successfully');
      } else {
        await api.post('/projects/admin/create', projectData);
        toast.success('Project created successfully');
      }

      setShowModal(false);
      setEditingProject(null);
      resetForm();
      loadProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    try {
      await api.delete(`/projects/admin/delete/${id}`);
      toast.success('Project deleted successfully');
      loadProjects();
    } catch (err) {
      toast.error('Failed to delete project');
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      tag: project.tag,
      description: project.description,
      longDescription: project.longDescription || '',
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      mainImage: project.mainImage,
      gallery: project.gallery || [],
      technologies: Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies,
      features: Array.isArray(project.features) ? project.features.join(', ') : project.features,
      keywords: Array.isArray(project.keywords) ? project.keywords.join(', ') : project.keywords,
      category: project.category,
      status: project.status,
      featured: project.featured,
      founders: Array.isArray(project.founders) ? project.founders : [],  // ✅ Array
      stats: {
        users: project.stats?.users || '',
        uptime: project.stats?.uptime || '',
        rating: project.stats?.rating || '',
        completedDate: project.stats?.completedDate || ''
      }
    });
    setShowModal(true);
  };

  const handleToggleFeatured = async (id) => {
    try {
      await api.put(`/projects/admin/toggle-featured/${id}`);
      toast.success('Featured status updated');
      loadProjects();
    } catch (err) {
      toast.error('Failed to update featured status');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      tag: '',
      description: '',
      longDescription: '',
      liveUrl: '',
      githubUrl: '',
      mainImage: '',
      gallery: [],
      technologies: '',
      features: '',
      keywords: '',
      category: 'Web',
      status: 'completed',
      featured: false,
      founders: [],  // ✅ Array
      stats: {
        users: '',
        uptime: '',
        rating: '',
        completedDate: ''
      }
    });
  };

  const openNewProjectModal = () => {
    setEditingProject(null);
    resetForm();
    setShowModal(true);
  };

  // ✅ Toggle founder selection
  const toggleFounder = (founderName) => {
    setFormData(prev => ({
      ...prev,
      founders: prev.founders.includes(founderName)
        ? prev.founders.filter(f => f !== founderName)
        : [...prev.founders, founderName]
    }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Projects Management</h1>
        <button
          onClick={openNewProjectModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-lg transition-all"
        >
          <Plus size={18} /> Add Project
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full" />
        </div>
      ) : (
        <div className="glass-strong rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left p-4 text-sm">Project</th>
                  <th className="text-left p-4 text-sm">Category</th>
                  <th className="text-left p-4 text-sm">Founders</th>
                  <th className="text-left p-4 text-sm">Status</th>
                  <th className="text-left p-4 text-sm">Featured</th>
                  <th className="text-left p-4 text-sm">Added</th>
                  <th className="text-left p-4 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project._id} className="border-t border-white/5 hover:bg-white/5">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={project.mainImage} 
                          alt={project.title}
                          className="w-12 h-12 rounded-lg object-cover"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/100x100/3b82f6/ffffff?text=' + encodeURIComponent(project.title[0]);
                          }}
                        />
                        <div>
                          <p className="font-semibold">{project.title}</p>
                          <p className="text-xs text-white/50">{project.tag}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400">
                        {project.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {project.founders && project.founders.length > 0 ? (
                          project.founders.map((f, i) => (
                            <span key={i} className="px-2 py-1 rounded-full text-xs bg-purple-500/20 text-purple-400">
                              {f}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-white/40">None</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        project.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        project.status === 'ongoing' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-orange-500/20 text-orange-400'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleFeatured(project._id)}
                        className={`p-2 rounded-lg transition ${
                          project.featured ? 'text-yellow-400 bg-yellow-500/20' : 'text-white/30 hover:text-yellow-400'
                        }`}
                      >
                        <Star size={16} fill={project.featured ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                    <td className="p-4 text-sm text-white/60">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(project)}
                          className="p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition"
                        >
                          <Edit size={16} />
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                        <button
                          onClick={() => handleDelete(project._id)}
                          className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Project Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass-strong rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  {editingProject ? 'Edit Project' : 'Add New Project'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg glass hover:bg-white/10 transition"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Project Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      required
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Tag *</label>
                    <input
                      type="text"
                      value={formData.tag}
                      onChange={e => setFormData({...formData, tag: e.target.value})}
                      required
                      placeholder="e.g., SaaS, Web, Mobile"
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Short Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    required
                    rows="2"
                    className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Long Description</label>
                  <textarea
                    value={formData.longDescription}
                    onChange={e => setFormData({...formData, longDescription: e.target.value})}
                    rows="3"
                    className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none resize-none"
                  />
                </div>

                {/* URLs */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Live URL</label>
                    <input
                      type="url"
                      value={formData.liveUrl}
                      onChange={e => setFormData({...formData, liveUrl: e.target.value})}
                      placeholder="https://..."
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">GitHub URL</label>
                    <input
                      type="url"
                      value={formData.githubUrl}
                      onChange={e => setFormData({...formData, githubUrl: e.target.value})}
                      placeholder="https://github.com/..."
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Images */}
                <div>
                  <label className="block text-sm mb-2">Main Image URL *</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={formData.mainImage}
                      onChange={e => setFormData({...formData, mainImage: e.target.value})}
                      required
                      placeholder="https://..."
                      className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">
                      <ImageIcon size={20} className="text-white/40" />
                    </div>
                  </div>
                  {formData.mainImage && (
                    <img 
                      src={formData.mainImage} 
                      alt="Preview" 
                      className="mt-2 w-full h-48 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=Preview';
                      }}
                    />
                  )}
                </div>

                {/* Tech & Features */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Technologies (comma separated)</label>
                    <input
                      type="text"
                      value={formData.technologies}
                      onChange={e => setFormData({...formData, technologies: e.target.value})}
                      placeholder="React, Node.js, MongoDB"
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Features (comma separated)</label>
                    <input
                      type="text"
                      value={formData.features}
                      onChange={e => setFormData({...formData, features: e.target.value})}
                      placeholder="Real-time, Analytics, API"
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* ✅ Founder Selection - Checkboxes */}
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold mb-4">Select Founders (who worked on this project)</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {FOUNDERS.map(founder => (
                      <label
                        key={founder}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                          formData.founders.includes(founder)
                            ? 'bg-blue-500/20 border border-blue-500/50'
                            : 'bg-white/5 border border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.founders.includes(founder)}
                          onChange={() => toggleFounder(founder)}
                          className="w-5 h-5 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{founder}</p>
                        </div>
                        {formData.founders.includes(founder) && (
                          <Check size={16} className="text-blue-400" />
                        )}
                      </label>
                    ))}
                  </div>
                  {formData.founders.length === 0 && (
                    <p className="text-xs text-white/40 mt-2">Select at least one founder</p>
                  )}
                </div>

                {/* Category & Status */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    >
                      <option value="Web">Web</option>
                      <option value="SaaS">SaaS</option>
                      <option value="Mobile">Mobile</option>
                      <option value="AI">AI</option>
                      <option value="E-commerce">E-commerce</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={e => setFormData({...formData, status: e.target.value})}
                      className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                    >
                      <option value="completed">Completed</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                  <div className="flex items-center">
                    <label className="flex items-center gap-2 cursor-pointer mt-6">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={e => setFormData({...formData, featured: e.target.checked})}
                        className="w-5 h-5 rounded border-white/20 bg-white/5 text-blue-500 focus:ring-blue-500"
                      />
                      <span className="text-sm">Featured Project</span>
                    </label>
                  </div>
                </div>

                {/* Stats */}
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold mb-4">Project Stats</h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Users</label>
                      <input
                        type="text"
                        value={formData.stats.users}
                        onChange={e => setFormData({...formData, stats: {...formData.stats, users: e.target.value}})}
                        placeholder="100k+"
                        className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Uptime</label>
                      <input
                        type="text"
                        value={formData.stats.uptime}
                        onChange={e => setFormData({...formData, stats: {...formData.stats, uptime: e.target.value}})}
                        placeholder="99.9%"
                        className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Rating</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        value={formData.stats.rating}
                        onChange={e => setFormData({...formData, stats: {...formData.stats, rating: e.target.value}})}
                        placeholder="4.9"
                        className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Completed Date</label>
                      <input
                        type="text"
                        value={formData.stats.completedDate}
                        onChange={e => setFormData({...formData, stats: {...formData.stats, completedDate: e.target.value}})}
                        placeholder="2024"
                        className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-lg transition-all"
                  >
                    {editingProject ? 'Update Project' : 'Create Project'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-6 py-3 rounded-xl glass hover:bg-white/10 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}