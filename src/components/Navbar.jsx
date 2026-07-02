import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, LogIn, UserPlus, LogOut, Shield, User, Package } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setOpen(false);
    navigate("/");
  };

  const aboutItems = [
    { to: "/about", label: "About Company" },
    { to: "/founders/muhammad-subhan", label: "Muhammad Subhan" },
    { to: "/founders/muhammad-muneebuddin", label: "Muhammad Muneebuddin" },
    { to: "/founders/muhammad-khizer", label: "Muhammad Khizer" },
    { to: "/founders/babar-ali-ashrafi", label: "Babar Ali Ashrafi" },
  ];

  const serviceItems = [
    { to: "/services/web-development", label: "Web Development" },
    { to: "/services/ui-ux-design", label: "UI/UX Design" },
    { to: "/services/full-stack", label: "Full Stack Development" },
    { to: "/services/ai-solutions", label: "AI Solutions" },
    { to: "/services/mobile-development", label: "Mobile Development" },
  ];

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 text-sm font-medium transition-all hover:text-blue-400 ${isActive ? "text-blue-400" : "text-white/80"}`;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all ${scrolled ? "glass-strong py-3" : "py-5"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
       {/* Logo */}
<Link
  to="/"
  className="flex items-center gap-3"
  onClick={() => setOpen(false)}
>
  <img 
    src="/images/Cobrix-logo.jpg" 
    alt="COBRIX" 
    className="h-10 w-auto"
  />
</Link>
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdown("about")}
            onMouseLeave={() => setDropdown(null)}
          >
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/80 hover:text-blue-400">
              About <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {dropdown === "about" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-64 glass-strong rounded-xl p-2 border border-white/10"
                >
                  {aboutItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-3 text-sm hover:bg-white/5 rounded-lg transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdown("services")}
            onMouseLeave={() => setDropdown(null)}
          >
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/80 hover:text-blue-400">
              Services <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {dropdown === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-64 glass-strong rounded-xl p-2 border border-white/10"
                >
                  {serviceItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-3 text-sm hover:bg-white/5 rounded-lg transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          <NavLink to="/feedback" className={navLinkClass}>
            Feedback
          </NavLink>
        </div>

        {/* Desktop Auth Buttons / User Menu */}
        <div className="hidden lg:flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/80 hover:text-blue-400 transition"
              >
                <LogIn size={16} /> Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/20 text-sm font-semibold hover:bg-white/10 transition"
              >
                <UserPlus size={16} /> Register
              </Link>
              <Link
                to="/order"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Order Now
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/order"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Order Now
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full glass hover:bg-white/10 transition"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="text-sm font-medium max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-56 glass-strong rounded-xl p-2 border border-white/10"
                    >
                      <div className="px-4 py-3 border-b border-white/10 mb-2">
                        <p className="text-sm font-semibold">{user.name}</p>
                        <p className="text-xs text-white/50 truncate">
                          {user.email}
                        </p>
                        <span
                          className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${
                            user.role === "admin"
                              ? "bg-purple-500/20 text-purple-400"
                              : "bg-blue-500/20 text-blue-400"
                          }`}
                        >
                          {user.role === "admin" ? "Admin" : "User"}
                        </span>
                      </div>

                      {user.role === "admin" && (
                        <Link
                          to="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/5 rounded-lg transition"
                        >
                          <Shield size={16} className="text-purple-400" /> Admin
                          Dashboard
                        </Link>
                      )}

                      {/* ✅ FIXED: My Orders link added here */}
                      <Link
                        to="/my-orders"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/5 rounded-lg transition"
                      >
                        <Package size={16} className="text-blue-400" /> My Orders
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/5 rounded-lg transition"
                      >
                        <User size={16} /> My Profile
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden glass-strong overflow-hidden"
          >
            <div className="px-6 py-4 space-y-2">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-blue-400"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-blue-400"
              >
                About
              </Link>
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-blue-400"
              >
                Services
              </Link>
              <Link
                to="/projects"
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-blue-400"
              >
                Projects
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-blue-400"
              >
                Contact
              </Link>
              <Link
                to="/feedback"
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-blue-400"
              >
                Feedback
              </Link>

              <div className="pt-4 border-t border-white/10 space-y-2">
                {!user ? (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-3 px-4 rounded-xl glass justify-center hover:bg-white/10 transition"
                    >
                      <LogIn size={16} /> Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 justify-center font-semibold"
                    >
                      <UserPlus size={16} /> Register
                    </Link>
                    <Link
                      to="/order"
                      onClick={() => setOpen(false)}
                      className="block py-3 px-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-center font-semibold"
                    >
                      Order Now
                    </Link>
                  </>
                ) : (
                  <>
                    <div className="px-4 py-3 glass rounded-xl mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{user.name}</p>
                          <p className="text-xs text-white/50 truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {user.role === "admin" && (
                      <Link
                        to="/admin"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 py-3 px-4 rounded-xl bg-purple-500/20 text-purple-400 justify-center"
                      >
                        <Shield size={16} /> Admin Dashboard
                      </Link>
                    )}

                    {/* ✅ FIXED: My Orders link added here for logged-in users */}
                    <Link
                      to="/my-orders"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-3 px-4 rounded-xl glass justify-center hover:bg-white/10 transition"
                    >
                      <Package size={16} /> My Orders
                    </Link>

                    <Link
                      to="/order"
                      onClick={() => setOpen(false)}
                      className="block py-3 px-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-center font-semibold"
                    >
                      Order Now
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 py-3 px-4 rounded-xl bg-red-500/10 text-red-400 justify-center"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}