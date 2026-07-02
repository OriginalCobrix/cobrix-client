import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Palette, Cpu, Rocket, CheckCircle2, Star, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import HeroScene from '../three/HeroScene';
import ParticleField from '../three/ParticleField';
import AnimatedSection from '../components/AnimatedSection';
import api from '../services/api';

// ✅ Helper to ensure URLs have https://
const formatUrl = (url) => {
  if (!url) return '';
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
};

const founders = [
  { name: 'Muhammad Subhan', role: 'Co-Founder & CEO' },
  { name: 'Muhammad Muneebuddin', role: 'Co-Founder & CTO' },
  { name: 'Muhammad Khizer', role: 'Co-Founder & Lead Designer' },
  { name: 'Babar Ali Ashrafi', role: 'Co-Founder & Operations' },
];

const services = [
  { icon: Code2, title: 'Web Development', desc: 'MERN applications, SaaS platforms, enterprise solutions' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Modern interfaces & design systems' },
  { icon: Cpu, title: 'AI Solutions', desc: 'Intelligent automation & integrations' },
  { icon: Rocket, title: 'Full Stack', desc: 'End-to-end scalable applications' },
];

const testimonials = [
  { name: 'Sarah Johnson', role: 'CEO, TechVenture', text: 'Nexora transformed our vision into reality. The 3D animations and performance are unmatched.', rating: 5 },
  { name: 'Michael Chen', role: 'Founder, StartupX', text: 'World-class team. They delivered beyond expectations with premium quality.', rating: 5 },
  { name: 'Emma Williams', role: 'CTO, DataFlow', text: 'The best agency we have worked with. Professional, creative, and technically brilliant.', rating: 5 },
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProjects();
  }, []);

  const loadFeaturedProjects = async () => {
    try {
      setLoading(true);
      const res = await api.get('/projects?featured=true');
      if (res.data.projects.length === 0) {
        const allRes = await api.get('/projects');
        setProjects(allRes.data.projects.slice(0, 4));
      } else {
        setProjects(res.data.projects.slice(0, 4));
      }
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <HeroScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Sparkles size={16} className="text-blue-400" />
              <span className="text-sm">Premium Digital Agency</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
              Building Digital
              <br />
              <span className="gradient-text">Experiences</span>
              <br />
              Beyond Imagination
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8">
              Founded by visionary creators crafting world-class digital products for global brands.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Link to="/order" className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-blue-500/50 transition-all">
                Start Your Project <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </Link>
              <Link to="/services" className="px-8 py-4 rounded-full glass font-semibold hover:bg-white/10 transition">
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {founders.map((f, i) => (
                <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
                  className="px-4 py-2 glass rounded-full text-sm">
                  <span className="text-white/60">{f.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <AnimatedSection className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-white/40 text-sm mb-8">TRUSTED BY INNOVATIVE BUSINESSES</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            {['TechCorp', 'StartupX', 'DataFlow', 'CloudNine', 'InnovateLab', 'FutureScale'].map(b => (
              <div key={b} className="text-2xl font-bold text-white/30 hover:text-white/60 transition">{b}</div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* EXPERTISE */}
      <AnimatedSection className="py-32 relative">
        <div className="absolute inset-0 opacity-30"><ParticleField /></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">Our <span className="gradient-text">Expertise</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto">Cutting-edge solutions powered by modern technologies</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.title} whileHover={{ y: -10 }} transition={{ type: 'spring' }}
                className="glass-strong rounded-2xl p-8 hover:border-blue-500/50 transition-all group">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <s.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-white/60 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FEATURED PROJECTS */}
      <AnimatedSection className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
              <p className="text-white/60">Showcasing our finest work</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-2 text-blue-400 hover:gap-3 transition-all">View All <ArrowRight size={16} /></Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full" />
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl mb-4">No projects yet</p>
              <p className="text-white/40">Projects will appear here once added from admin panel</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer"
                >
                  {/* Project Image */}
                  <img
                    src={project.mainImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/800x600/3b82f6/ffffff?text=' + encodeURIComponent(project.title);
                    }}
                  />
                  
                  {/* ✅ FIXED: Added pointer-events-none so overlay doesn't block clicks */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none" />
                  
                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex gap-2 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                      {project.tag || project.category}
                    </span>
                    {project.featured && (
                      <span className="px-3 py-1 rounded-full bg-yellow-500/90 text-white text-xs font-semibold backdrop-blur-sm flex items-center gap-1">
                        <Star size={10} fill="currentColor" /> Featured
                      </span>
                    )}
                  </div>

                  {/* ✅ FIXED: Action Buttons with z-index and proper URL formatting */}
                  <div className="absolute bottom-6 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-20">
                    {project.liveUrl && (
                      <a
                        href={formatUrl(project.liveUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-4 rounded-lg bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-blue-600 transition shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={formatUrl(project.githubUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-4 rounded-lg glass text-white hover:bg-white/20 transition flex items-center justify-center shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GithubIcon size={18} />
                      </a>
                    )}
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end pointer-events-none">
                    <span className="text-xs uppercase tracking-widest mb-2 text-blue-400">{project.tag || project.category}</span>
                    <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                    <p className="text-white/70 text-sm line-clamp-2 mb-3">{project.description}</p>
                    
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map(t => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/90">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link to="/projects" className="inline-flex items-center gap-2 text-blue-400 hover:gap-3 transition-all">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* WHY CHOOSE US */}
      <AnimatedSection className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">Why <span className="gradient-text">Choose Us</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Premium Quality', desc: 'Every pixel crafted with precision and care' },
              { title: 'Modern Tech Stack', desc: 'Latest frameworks and best practices' },
              { title: 'On-Time Delivery', desc: 'We respect deadlines and commitments' },
              { title: '24/7 Support', desc: 'Round-the-clock assistance for our clients' },
              { title: 'Scalable Solutions', desc: 'Built to grow with your business' },
              { title: 'Award Winning', desc: 'Recognized for excellence in design' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* PROCESS */}
      <AnimatedSection className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">Our <span className="gradient-text">Process</span></h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Discovery', desc: 'Understanding your vision' },
              { num: '02', title: 'Design', desc: 'Crafting the experience' },
              { num: '03', title: 'Develop', desc: 'Building with precision' },
              { num: '04', title: 'Deploy', desc: 'Launch & support' },
            ].map((step, i) => (
              <div key={i} className="glass-strong rounded-2xl p-8 relative">
                <div className="text-6xl font-bold gradient-text mb-4">{step.num}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-white/60 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* TESTIMONIALS */}
      <AnimatedSection className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">Client <span className="gradient-text">Love</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-strong rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-white/80 mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-white/50">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FINAL CTA */}
      <AnimatedSection className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass-strong rounded-3xl p-12 md:p-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20" />
            <div className="relative">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Build <span className="gradient-text">Something Amazing?</span></h2>
              <p className="text-white/60 mb-8 text-lg">Let's turn your vision into reality</p>
              <Link to="/order" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all">
                Start Your Project <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}