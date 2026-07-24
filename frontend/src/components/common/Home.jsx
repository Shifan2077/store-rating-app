import { Link, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getRolePath } from '../../features/auth/authUtils.js';

function Home() {
  const { user } = useSelector((state) => state.auth);
  if (user) return <Navigate to={getRolePath(user.role)} replace />;

  return (
    <section className="hero">
      <p className="eyebrow">Store Rating Platform</p>
      <h1>Discover and rate the stores you visit.</h1>
      <p>Sign in to continue, or create a user account to get started.</p>
      <div className="hero-actions"><Link className="button" to="/login">Login</Link><Link className="button button-secondary" to="/register">Register</Link></div>
    </section>
  );
}

export default Home;
