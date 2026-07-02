import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import About from './pages/About';
import Founder from './pages/Founder';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Projects from './pages/Projects';
import OrderNow from './pages/OrderNow';
import Contact from './pages/Contact';
import Feedback from './pages/Feedback';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/Orders';
import AdminUsers from './pages/admin/Users';
import AdminFeedback from './pages/admin/Feedback';
import AdminContacts from './pages/admin/Contacts';
import ProtectedRoute from './components/ProtectedRoute';
import MyOrders from './pages/MyOrders';
import AdminProjects from './pages/admin/Projects';

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/founders/:name" element={<Founder />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
    
        {/* 🔒 PROTECTED: Order Now requires login */}
        <Route
          path="/order"
          element={
            <ProtectedRoute>
              <OrderNow />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* 🔒 PROTECTED: Admin routes require admin role */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="feedback" element={<AdminFeedback />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="projects" element={<AdminProjects />} />
      </Route>
      <Route
  path="/my-orders"
  element={
    <ProtectedRoute>
      <MyOrders />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}