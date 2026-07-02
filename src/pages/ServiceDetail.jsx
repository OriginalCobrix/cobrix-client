import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';

const servicesData = {
  'web-development': {
    title: 'Web Development', color: 'from-blue-500 to-cyan-500',
    desc: 'We build powerful, scalable web applications using the MERN stack and modern technologies.',
    features: ['Custom MERN Applications', 'SaaS Platforms', 'Enterprise Solutions', 'E-commerce', 'API Development', 'Performance Optimization'],
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Next.js'],
    process: ['Discovery & Planning', 'UI/UX Design', 'Development', 'Testing & QA', 'Deployment', 'Support']
  },
  'ui-ux-design': {
    title: 'UI/UX Design', color: 'from-purple-500 to-pink-500',
    desc: 'Crafting beautiful, intuitive interfaces that delight users and drive engagement.',
    features: ['Modern Interfaces', 'Interactive Prototypes', 'Design Systems', 'User Research', 'Wireframing', 'Brand Identity'],
    tech: ['Figma', 'Adobe XD', 'Sketch', 'Framer', 'After Effects'],
    process: ['Research', 'Wireframes', 'Visual Design', 'Prototyping', 'Testing', 'Handoff']
  },
  'full-stack': {
    title: 'Full Stack Development', color: 'from-orange-500 to-red-500',
    desc: 'End-to-end development covering frontend, backend, and database architecture.',
    features: ['Frontend Development', 'Backend APIs', 'Database Design', 'Authentication', 'Cloud Deployment', 'DevOps'],
    tech: ['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'],
    process: ['Architecture', 'Frontend', 'Backend', 'Integration', 'Testing', 'Launch']
  },
  'ai-solutions': {
    title: 'AI Solutions', color: 'from-green-500 to-emerald-500',
    desc: 'Intelligent automation and AI integrations to supercharge your business.',
    features: ['AI Integrations', 'Business Automation', 'Chatbots', 'ML Models', 'Data Analytics', 'Predictive Systems'],
    tech: ['OpenAI', 'TensorFlow', 'Python', 'LangChain', 'Vector DBs'],
    process: ['Analysis', 'Model Design', 'Training', 'Integration', 'Testing', 'Deployment']
  },
  'mobile-development': {
    title: 'Mobile Development', color: 'from-indigo-500 to-purple-500',
    desc: 'Native and cross-platform mobile applications for iOS and Android.',
    features: ['iOS Apps', 'Android Apps', 'Cross-platform', 'Responsive Design', 'App Store Deployment', 'Push Notifications'],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    process: ['Planning', 'Design', 'Development', 'Testing', 'Deployment', 'Maintenance']
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = servicesData[slug];

  if (!service) return <div className="min-h-screen pt-32 text-center">Service not found</div>;

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className={`relative rounded-3xl overflow-hidden mb-16 p-12 md:p-20 bg-gradient-to-br ${service.color}`}>
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative">
              <h1 className="text-5xl md:text-7xl font-bold mb-4">{service.title}</h1>
              <p className="text-xl text-white/90 max-w-2xl">{service.desc}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass-strong rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Features</h3>
              <ul className="space-y-3">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-3"><CheckCircle className="text-blue-400 flex-shrink-0" size={20} /> {f}</li>
                ))}
              </ul>
            </div>
            <div className="glass-strong rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {service.tech.map(t => (
                  <span key={t} className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold mb-6 text-center">Our Process</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {service.process.map((p, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold flex-shrink-0">{i + 1}</div>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link to="/order" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all">
              Start Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}