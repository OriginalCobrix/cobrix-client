import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  GithubIcon,
  TwitterIcon,
  LinkedinIcon,
  InstagramIcon,
} from "./BrandIcons";

export default function Footer() {
  const socials = [
    { Icon: GithubIcon, label: "GitHub", href: "https://github.com/OriginalCobrix" },
    { Icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-subhan-2b7544361/" },
    { Icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/officialcobrix/" },
  ];

  const founders = [
    { name: "Muhammad Subhan", path: "/founders/muhammad-subhan" },
    { name: "Muhammad Muneebuddin", path: "/founders/muhammad-muneebuddin" },
    { name: "Muhammad Khizer", path: "/founders/muhammad-khizer" },
    { name: "Babar Ali Ashrafi", path: "/founders/babar-ali-ashrafi" },
  ];

  const services = [
    { name: "Web Development", path: "/services/web-development" },
    { name: "UI/UX Design", path: "/services/ui-ux-design" },
    { name: "Full Stack", path: "/services/full-stack" },
    { name: "AI Solutions", path: "/services/ai-solutions" },
    { name: "Mobile Apps", path: "/services/mobile-development" },
  ];

  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Order Now", path: "/order" },
    { name: "Contact", path: "/contact" },
    { name: "Feedback", path: "/feedback" },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-black/50 pt-20 pb-8">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Top Section - Logo & Description */}
        <div className="text-center mb-16">
          <Link to="/" className="inline-flex items-center gap-3 mb-4">
            <div>
              <img
                src="/images/Cobrix-logo.jpg"
                alt="COBRIX"
                className="h-12 w-auto mb-4 m-auto"
              />
              <p className="text-white/60 text-sm mb-4">
                Professional Web, Software & Mobile Development. Building
                digital experiences beyond imagination.
              </p>
              {/* ... rest of footer ... */}
            </div>
          </Link>
        </div>

        {/* Main Grid - 4 Columns */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1 - Social Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Connect With Us</h4>
            <p className="text-white/60 text-sm mb-4">
              Follow us on social media for updates and insights.
            </p>
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-500/20 hover:text-blue-400 transition"
                >
                  <s.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Founders */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Founders</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {founders.map((f) => (
                <li key={f.path}>
                  <Link to={f.path} className="hover:text-blue-400 transition">
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {services.map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="hover:text-blue-400 transition">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400 flex-shrink-0" />
                <a
                  href="mailto:contactcobrix@gmail.com"
                  className="hover:text-blue-400 transition"
                >
                  contactcobrix@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-blue-400 flex-shrink-0" />
                <a
                  href="tel:+923232184297"
                  className="hover:text-blue-400 transition"
                >
                  +92 323 2184297
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-blue-400 flex-shrink-0" />
                <span>Global / Remote</span>
              </li>
            </ul>

            {/* Quick Links */}
            <h4 className="font-semibold mb-3 mt-6 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-blue-400 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="glass-strong rounded-2xl p-8 mb-12 text-center">
          <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
          <p className="text-white/60 text-sm mb-4">
            Subscribe to our newsletter for the latest updates and insights.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/40 text-center md:text-left">
              © 2026 Cobrix. Crafted with passion by Subhan, Muneebuddin, Khizer
              & Babar.
            </p>
            <div className="flex gap-6 text-sm text-white/40">
              <a href="#" className="hover:text-blue-400 transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
