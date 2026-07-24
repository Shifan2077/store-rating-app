import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import Pagination from '../../components/common/Pagination.jsx';
import SearchBar from '../../components/common/SearchBar.jsx';
import SortDropdown from '../../components/common/SortDropdown.jsx';
import RatingsTable from '../../components/storeOwner/RatingsTable.jsx';
import { fetchStoreOwnerRatings } from '../../features/storeOwner/storeOwnerSlice.js';
import { getErrorMessage } from '../../features/storeOwner/storeOwnerService.js';
import StoreOwnerNav from './StoreOwnerNav.jsx';

function StoreOwnerRatings() {
  const dispatch = useDispatch();
  const { ratings, ratingsLoading } = useSelector((state) => state.storeOwner);
  const [query, setQuery] = useState({ search: '', sort: 'createdAt', order: 'desc', page: 1, limit: 10 });
  const loadRatings = useCallback(() => dispatch(fetchStoreOwnerRatings(query)).unwrap().catch((error) => toast.error(getErrorMessage(error))), [dispatch, query]);
  useEffect(() => { loadRatings(); }, [loadRatings]);
  const updateSearch = useCallback((search) => setQuery((current) => current.search === search ? current : { ...current, search, page: 1 }), []);

  return <section className="store-owner-page"><StoreOwnerNav /><div className="page-heading"><div><h1>Ratings</h1><p>Feedback from customers who rated your store.</p></div></div><div className="table-controls"><SearchBar value={query.search} onSearch={updateSearch} placeholder="Search by name or email" /><SortDropdown sort={query.sort} order={query.order} options={[{ value: 'name', label: 'Name' }, { value: 'email', label: 'Email' }, { value: 'rating', label: 'Rating' }, { value: 'createdAt', label: 'Created date' }]} onSortChange={(sort) => setQuery((current) => ({ ...current, sort, page: 1 }))} onOrderChange={(order) => setQuery((current) => ({ ...current, order, page: 1 }))} /></div><RatingsTable rows={ratings?.items || []} loading={ratingsLoading} /><Pagination currentPage={ratings?.currentPage || 1} totalPages={ratings?.totalPages || 0} totalItems={ratings?.totalItems || 0} limit={query.limit} onPageChange={(page) => setQuery((current) => ({ ...current, page }))} onLimitChange={(limit) => setQuery((current) => ({ ...current, limit, page: 1 }))} /></section>;
}

export default StoreOwnerRatings;
