import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star, Users, TrendingUp } from 'lucide-react';  // ✅ Removed 'Github'
import { GithubIcon } from '../components/BrandIcons';  // ✅ Added GithubIcon import
import api from '../services/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadProjects();
  }, [filter]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const query = filter !== 'all' ? `?category=${filter}` : '';
      const res = await api.get(`/projects${query}`);
      setProjects(res.data.projects);
    } catch (err) {
      console.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'Web', 'SaaS', 'Mobile', 'AI', 'E-commerce', 'Healthcare'];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Our <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto mb-8">
              A showcase of our finest work delivering exceptional digital experiences
            </p>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                      : 'glass text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full" />
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl">No projects found</p>
            </div>
          ) : (
            /* Projects Grid */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-strong rounded-2xl overflow-hidden group"
                >
                  {/* Project Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.mainImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=' + encodeURIComponent(project.title);
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                        {project.tag || project.category}
                      </span>
                      {project.featured && (
                        <span className="px-3 py-1 rounded-full bg-yellow-500/90 text-white text-xs font-semibold backdrop-blur-sm flex items-center gap-1">
                          <Star size={10} fill="currentColor" /> Featured
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 px-4 rounded-lg bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-blue-600 transition"
                        >
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2.5 px-4 rounded-lg glass text-white hover:bg-white/20 transition flex items-center justify-center"
                        >
                          {/* ✅ FIXED: Using GithubIcon from BrandIcons */}
                          <GithubIcon size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/60 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.slice(0, 4).map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                            {t}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/60">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Features */}
                    {project.features && project.features.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.features.slice(0, 3).map(f => (
                            <span key={f} className="text-xs px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Stats */}
                    {project.stats && (project.stats.users || project.stats.uptime || project.stats.rating) && (
                      <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4">
                        {project.stats.users && (
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-white/60 mb-1">
                              <Users size={12} />
                            </div>
                            <p className="text-sm font-semibold text-white">{project.stats.users}</p>
                            <p className="text-xs text-white/40">Users</p>
                          </div>
                        )}
                        {project.stats.uptime && (
                          <div className="text-center border-l border-white/10">
                            <div className="flex items-center justify-center gap-1 text-white/60 mb-1">
                              <TrendingUp size={12} />
                            </div>
                            <p className="text-sm font-semibold text-white">{project.stats.uptime}</p>
                            <p className="text-xs text-white/40">Uptime</p>
                          </div>
                        )}
                        {project.stats.rating && (
                          <div className="text-center border-l border-white/10">
                            <div className="flex items-center justify-center gap-1 text-white/60 mb-1">
                              <Star size={12} />
                            </div>
                            <p className="text-sm font-semibold text-white">{project.stats.rating}</p>
                            <p className="text-xs text-white/40">Rating</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="glass-strong rounded-3xl p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Your <span className="gradient-text">Project?</span>
              </h2>
              <p className="text-white/60 mb-8 max-w-2xl mx-auto">
                Let's collaborate to bring your vision to life with cutting-edge technology and exceptional design.
              </p>
              <a
                href="/order"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all"
              >
                Start Your Project <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}