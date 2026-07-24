import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import AddUser from './pages/admin/AddUser.jsx';
import AdminStores from './pages/admin/AdminStores.jsx';
import AddStore from './pages/admin/AddStore.jsx';
import UserStores from './pages/user/UserStores.jsx';
import StoreOwnerDashboard from './pages/storeOwner/StoreOwnerDashboard.jsx';
import StoreOwnerRatings from './pages/storeOwner/StoreOwnerRatings.jsx';
import MainLayout from './components/layout/MainLayout.jsx';
import Home from './components/common/Home.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import Unauthorized from './pages/Unauthorized.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="unauthorized" element={<Unauthorized />} />
          <Route path="admin" element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="users/add" element={<AddUser />} />
            <Route path="stores" element={<AdminStores />} />
            <Route path="stores/add" element={<AddStore />} />
          </Route>
          <Route path="user" element={<ProtectedRoute allowedRoles={['USER']}><UserStores /></ProtectedRoute>} />
          <Route path="store-owner" element={<ProtectedRoute allowedRoles={['STORE_OWNER']} />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StoreOwnerDashboard />} />
            <Route path="ratings" element={<StoreOwnerRatings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
    </BrowserRouter>
  );
}

export default App;
