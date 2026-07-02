import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/BrandIcons';
import api from '../services/api';

// Founder data (bio, skills, etc.)
const foundersData = {
  'muhammad-subhan': {
    name: 'Muhammad Subhan',
    role: 'Co-Founder & CEO',
    bio: 'Visionary leader driving Nexora\'s strategic direction. Passionate about building world-class digital products and empowering teams to achieve greatness.',
    skills: ['Leadership', 'Strategy', 'Business Development', 'Product Vision'],
    experience: '8+ years in tech leadership',
    achievements: ['Led 50+ successful projects', 'Built global client network', 'Industry speaker'],
  },
  'muhammad-muneebuddin': {
    name: 'Muhammad Muneebuddin',
    role: 'Co-Founder & CTO',
    bio: 'Technical mastermind architecting Nexora\'s solutions. Expert in full-stack development and system architecture with a passion for clean code.',
    skills: ['MERN Stack', 'System Architecture', 'Cloud Computing', 'DevOps'],
    experience: '7+ years in software engineering',
    achievements: ['Architected 100+ applications', 'Open source contributor', 'Tech mentor'],
  },
  'muhammad-khizer': {
    name: 'Muhammad Khizer',
    role: 'Co-Founder & Lead Designer',
    bio: 'Creative genius behind Nexora\'s stunning interfaces. Blending aesthetics with functionality to create memorable user experiences.',
    skills: ['UI/UX Design', '3D Animation', 'Motion Design', 'Design Systems'],
    experience: '6+ years in design',
    achievements: ['Award-winning designs', 'Design system architect', 'UX researcher'],
  },
  'babar-ali-ashrafi': {
    name: 'Babar Ali Ashrafi',
    role: 'Co-Founder & Operations',
    bio: 'Operational excellence champion ensuring every project runs smoothly. Expert in project management and client relations.',
    skills: ['Project Management', 'Operations', 'Client Relations', 'Quality Assurance'],
    experience: '7+ years in operations',
    achievements: ['Managed 200+ projects', '99% client satisfaction', 'Process optimization expert'],
  }
};

export default function Founder() {
  const { name } = useParams();
  const founder = foundersData[name];
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (founder) {
      loadFounderProjects();
    }
  }, [name]);

  const loadFounderProjects = async () => {
    try {
      setLoading(true);
      // Fetch projects where this founder is listed
      const res = await api.get(`/projects?founder=${encodeURIComponent(founder.name)}`);
      setProjects(res.data.projects);
    } catch (err) {
      console.error('Failed to load founder projects:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!founder) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Founder Not Found</h1>
        <Link to="/about" className="text-blue-400 hover:underline">
          ← Back to About
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Profile Section */}
          <div className="glass-strong rounded-3xl p-8 md:p-12 mb-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-6xl font-bold mb-4">
                  {founder.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex gap-3 justify-center">
                  <a href="#" aria-label="GitHub" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-500/20 hover:text-blue-400 transition">
                    <GithubIcon size={18} />
                  </a>
                  <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-500/20 hover:text-blue-400 transition">
                    <LinkedinIcon size={18} />
                  </a>
                  <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-500/20 hover:text-blue-400 transition">
                    <TwitterIcon size={18} />
                  </a>
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="text-blue-400 mb-2">{founder.role}</p>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{founder.name}</h1>
                <p className="text-white/70 text-lg mb-6">{founder.bio}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {founder.skills.map(s => (
                    <span key={s} className="px-3 py-1 rounded-full glass text-sm">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} className="text-blue-400" />
                    {founder.experience}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements & Expertise */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="glass-strong rounded-2xl p-8">
              <Award className="text-blue-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">Achievements</h3>
              <ul className="space-y-2 text-white/70">
                {founder.achievements.map((a, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-blue-400">▸</span> {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-strong rounded-2xl p-8">
              <Code2 className="text-purple-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {founder.skills.map(s => (
                  <span key={s} className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-purple-500/30">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ✅ Projects Section - Dynamic from API */}
          <h2 className="text-3xl font-bold mb-8">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full" />
            </div>
          ) : projects.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center">
              <Code2 size={64} className="mx-auto text-white/20 mb-4" />
              <h3 className="text-2xl font-bold mb-2">No Projects Yet</h3>
              <p className="text-white/60 mb-6">
                Projects will appear here once added from admin panel with this founder selected.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass-strong rounded-2xl overflow-hidden group"
                >
                  {/* Project Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.mainImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=' + encodeURIComponent(project.title);
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    
                    {/* Overlay Buttons */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl.startsWith('http') ? project.liveUrl : `https://${project.liveUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-lg bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-1 hover:bg-blue-600 transition"
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl.startsWith('http') ? project.githubUrl : `https://${project.githubUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 rounded-lg glass text-white hover:bg-white/10 transition flex items-center justify-center"
                        >
                          <GithubIcon size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-white/60 text-sm mb-3 line-clamp-2">{project.description}</p>
                    
                    {/* Tech Stack */}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.slice(0, 4).map(t => (
                          <span key={t} className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Features */}
                    {project.features && project.features.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-white/50 mb-2">Key Features:</p>
                        <div className="flex flex-wrap gap-1">
                          {project.features.slice(0, 3).map(f => (
                            <span key={f} className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Stats */}
                    {project.stats && (project.stats.users || project.stats.rating) && (
                      <div className="pt-3 border-t border-white/10 flex justify-between text-xs text-white/50">
                        {project.stats.users && <span>👥 {project.stats.users} users</span>}
                        {project.stats.rating && <span>⭐ {project.stats.rating}/5</span>}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}