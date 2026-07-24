import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DashboardCard from '../../components/common/DashboardCard.jsx';
import { fetchDashboard } from '../../features/admin/adminSlice.js';
import AdminNav from './AdminNav.jsx';

function AdminDashboard() {
  const dispatch = useDispatch();
  const { dashboard, dashboardLoading } = useSelector((state) => state.admin);
  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);
  return <section className="admin-page"><AdminNav /><div className="page-heading"><div><h1>Admin dashboard</h1><p>Overview of your Store Rating platform.</p></div></div><div className="dashboard-grid">
    <DashboardCard label="Total users" value={dashboardLoading ? '…' : dashboard?.totalUsers} />
    <DashboardCard label="Total stores" value={dashboardLoading ? '…' : dashboard?.totalStores} />
    <DashboardCard label="Total ratings" value={dashboardLoading ? '…' : dashboard?.totalRatings} />
  </div></section>;
}

export default AdminDashboard;
