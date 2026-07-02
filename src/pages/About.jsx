import { motion } from 'framer-motion';
import { Target, Eye, Heart, Zap } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

export default function About() {
  const timeline = [
    { year: '2023', title: 'Foundation', desc: 'Cobrix was born from a shared vision' },
    { year: '2024', title: 'Global Reach', desc: 'Expanded to serve clients worldwide' },
    { year: '2025', title: 'Innovation Hub', desc: 'Launched AI & advanced solutions division' },
    { year: '2026', title: 'Industry Leader', desc: 'Recognized among top digital agencies' },
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">About <span className="gradient-text">Nexora</span></h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">We are a collective of passionate creators, engineers, and designers building the digital future.</p>
        </motion.div>

        <AnimatedSection className="grid md:grid-cols-2 gap-8 mb-32">
          {[
            { icon: Target, title: 'Our Mission', desc: 'To empower businesses with cutting-edge digital solutions that drive growth and innovation.' },
            { icon: Eye, title: 'Our Vision', desc: 'To become the world\'s most trusted digital agency, setting new standards in quality and creativity.' },
            { icon: Heart, title: 'Our Values', desc: 'Excellence, integrity, innovation, and unwavering commitment to client success.' },
            { icon: Zap, title: 'Our Approach', desc: 'Combining artistic vision with technical mastery to deliver transformative experiences.' },
          ].map((item, i) => (
            <div key={i} className="glass-strong rounded-2xl p-8">
              <item.icon size={40} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/60">{item.desc}</p>
            </div>
          ))}
        </AnimatedSection>

        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our <span className="gradient-text">Journey</span></h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600 hidden md:block" />
            {timeline.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className={`relative flex items-center mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="md:w-1/2 p-6">
                  <div className={`glass-strong rounded-2xl p-6 ${i % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="text-4xl font-bold gradient-text mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 w-4 h-4 rounded-full bg-blue-500 -translate-x-1/2 hidden md:block glow" />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}