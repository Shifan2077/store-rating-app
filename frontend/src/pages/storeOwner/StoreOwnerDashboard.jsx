import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import DashboardCard from '../../components/storeOwner/DashboardCard.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Loader from '../../components/common/Loader.jsx';
import { fetchStoreOwnerDashboard } from '../../features/storeOwner/storeOwnerSlice.js';
import { getErrorMessage } from '../../features/storeOwner/storeOwnerService.js';
import StoreOwnerNav from './StoreOwnerNav.jsx';

function StoreOwnerDashboard() {
  const dispatch = useDispatch();
  const { dashboard, dashboardLoading } = useSelector((state) => state.storeOwner);
  useEffect(() => { dispatch(fetchStoreOwnerDashboard()).unwrap().catch((error) => toast.error(getErrorMessage(error))); }, [dispatch]);

  return <section className="store-owner-page"><StoreOwnerNav /><div className="page-heading"><div><h1>Store dashboard</h1><p>Your store performance at a glance.</p></div></div>{dashboardLoading && !dashboard ? <Loader label="Loading store dashboard..." skeleton count={3} /> : !dashboard ? <EmptyState title="Store dashboard unavailable." description="Please try again shortly." /> : <div className="dashboard-grid store-dashboard-grid">
    <DashboardCard label="Store name" value={dashboard?.storeName} />
    <DashboardCard label="Store email" value={dashboard?.storeEmail} />
    <DashboardCard label="Store address" value={dashboard?.storeAddress} />
    <DashboardCard label="Average rating" value={dashboard?.averageRating === null ? 'Not rated yet' : dashboard?.averageRating} />
    <DashboardCard label="Total ratings" value={dashboard?.totalRatings} />
  </div>}</section>;
}

export default StoreOwnerDashboard;
