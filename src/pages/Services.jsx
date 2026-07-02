import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code2, Palette, Cpu, Rocket, Smartphone } from 'lucide-react';

const services = [
  { slug: 'web-development', icon: Code2, title: 'Web Development', desc: 'MERN applications, SaaS platforms, enterprise solutions', color: 'from-blue-500 to-cyan-500' },
  { slug: 'ui-ux-design', icon: Palette, title: 'UI/UX Design', desc: 'Modern interfaces, prototypes, design systems', color: 'from-purple-500 to-pink-500' },
  { slug: 'full-stack', icon: Rocket, title: 'Full Stack Development', desc: 'Frontend, backend, database — complete solutions', color: 'from-orange-500 to-red-500' },
  { slug: 'ai-solutions', icon: Cpu, title: 'AI Solutions', desc: 'AI integrations, automation, machine learning', color: 'from-green-500 to-emerald-500' },
  { slug: 'mobile-development', icon: Smartphone, title: 'Mobile Development', desc: 'Responsive mobile apps for iOS and Android', color: 'from-indigo-500 to-purple-500' },
];

export default function Services() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our <span className="gradient-text">Services</span></h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">Comprehensive digital solutions tailored to your needs</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}>
              <Link to={`/services/${s.slug}`} className="block glass-strong rounded-2xl p-8 h-full hover:border-blue-500/50 transition-all group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-6 group-hover:scale-110 transition`}>
                  <s.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-white/60 mb-4">{s.desc}</p>
                <span className="text-blue-400 text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Learn More →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}