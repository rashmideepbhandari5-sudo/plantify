import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Chat from './pages/Chat';
import Contact from './pages/Contact';
import Plant from './pages/Plant';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/admin/Dashboard';
import Orders from './pages/admin/Orders';
import Users from './pages/admin/Users';
import AddPlant from './pages/admin/AddPlant';

const legacyRoutes = [
  ['/index.html', '/'],
  ['/shop.html', '/shop'],
  ['/about.html', '/about'],
  ['/chat.html', '/chat'],
  ['/contact.html', '/contact'],
  ['/plant.html', '/plant'],
  ['/cart.html', '/cart'],
  ['/login.html', '/login'],
  ['/register.html', '/register'],
  ['/forgot-password.html', '/forgot-password'],
  ['/admin/dashboard.html', '/admin'],
  ['/admin/orders.html', '/admin/orders'],
  ['/admin/users.html', '/admin/users'],
  ['/admin/add-plant.html', '/admin/add-plant'],
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/plant" element={<Plant />} />
        <Route path="/cart" element={<Cart />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/forget-password"
        element={<Navigate to="/forgot-password" replace />}
      />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="users" element={<Users />} />
        <Route path="add-plant" element={<AddPlant />} />
      </Route>

      {legacyRoutes.map(([from, to]) => (
        <Route
          key={from}
          path={from}
          element={<Navigate to={to} replace />}
        />
      ))}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
