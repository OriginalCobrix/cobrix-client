import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard, // Dashboard icon
  ShoppingCart, // Orders icon
  Users, // Users icon
  MessageSquare, // Feedback icon
  Mail, // Contacts icon
  LogOut, // Logout icon
  FolderKanban, // Projects icon (replaces removed 'Projects')
} from "lucide-react";

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/orders", icon: ShoppingCart, label: "Orders" },
    { to: "/admin/projects", icon: FolderKanban, label: "Projects" },
    { to: "/admin/users", icon: Users, label: "Users" },
    { to: "/admin/feedback", icon: MessageSquare, label: "Feedback" },
    { to: "/admin/contacts", icon: Mail, label: "Contacts" },
  ];

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <aside className="w-64 glass-strong border-r border-white/10 p-6 hidden md:flex flex-col">
        <div className="mb-8">
          <NavLink to="/" className="flex items-center gap-2">
            <NavLink to="/" className="flex items-center gap-2">
              <img
                src="/images/Cobrix-logo.jpg"
                alt="COBRIX"
                className="h-10 w-auto"
              />
            </NavLink>
          </NavLink>
        </div>

        <nav className="space-y-2 flex-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <link.icon size={18} />
              <span className="text-sm font-medium">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="pt-8 border-t border-white/10">
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg hover:bg-red-500/10 text-red-400 transition"
          >
            <LogOut size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between mb-6">
          <NavLink to="/" className="flex items-center gap-2">
            <img src="/images/Cobrix-logo.jpg" alt="COBRIX" className="h-10 w-auto" />
          </NavLink>
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="p-2 rounded-lg glass text-red-400"
          >
            <LogOut size={20} />
          </button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30"
                    : "glass"
                }`
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </div>

        <Outlet />
      </main>
    </div>
  );
}
