import { NavLink } from 'react-router-dom';

function StoreOwnerNav() {
  return <nav className="admin-nav"><NavLink end to="/store-owner/dashboard">Dashboard</NavLink><NavLink to="/store-owner/ratings">Ratings</NavLink></nav>;
}

export default StoreOwnerNav;
