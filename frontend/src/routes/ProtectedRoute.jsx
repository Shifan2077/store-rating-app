import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

function ProtectedRoute({ allowedRoles, children }) {
  const { token, user, isLoading } = useSelector((state) => state.auth);
  const location = useLocation();

  if (isLoading) return <p className="page-status">Restoring your session…</p>;
  if (!token || !user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (allowedRoles?.length && !allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" replace />;

  return children || <Outlet />;
}

export default ProtectedRoute;
