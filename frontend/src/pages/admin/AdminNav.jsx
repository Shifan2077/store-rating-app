import { NavLink } from 'react-router-dom';

function AdminNav() {
  return <nav className="admin-nav"><NavLink end to="/admin">Dashboard</NavLink><NavLink to="/admin/users">Users</NavLink><NavLink to="/admin/stores">Stores</NavLink></nav>;
}

export default AdminNav;
