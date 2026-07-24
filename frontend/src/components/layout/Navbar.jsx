import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearStoredAuth } from '../../features/auth/authStorage.js';
import { logout } from '../../features/auth/authSlice.js';

function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearStoredAuth();
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/">Store Rating</Link>
      <nav>
        {user ? (
          <div className="user-menu">
            <span>{user.name}</span>
            <span className="role-badge">{user.role}</span>
            <button type="button" className="link-button" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="nav-links">
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
