import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import EmptyState from '../../components/common/EmptyState.jsx';
import Loader from '../../components/common/Loader.jsx';
import Pagination from '../../components/common/Pagination.jsx';
import SearchBar from '../../components/common/SearchBar.jsx';
import SortDropdown from '../../components/common/SortDropdown.jsx';
import StoreCard from '../../components/user/StoreCard.jsx';
import { fetchUserStores, rateStore } from '../../features/user/userSlice.js';
import { getErrorMessage } from '../../features/user/userService.js';

function UserStores() {
  const dispatch = useDispatch();
  const { stores, storesLoading, ratingStoreId } = useSelector((state) => state.user);
  const [query, setQuery] = useState({ search: '', sort: 'name', order: 'asc', page: 1, limit: 10 });
  const loadStores = useCallback(() => dispatch(fetchUserStores(query)), [dispatch, query]);
  useEffect(() => { loadStores(); }, [loadStores]);
  const updateSearch = useCallback((search) => setQuery((current) => current.search === search ? current : { ...current, search, page: 1 }), []);
  const handleRate = async (store, rating) => {
    try {
      await dispatch(rateStore({ storeId: store.id, rating, currentUserRating: store.currentUserRating })).unwrap();
      toast.success(store.currentUserRating === null ? 'Rating submitted.' : 'Rating updated.');
      loadStores();
    } catch (error) { toast.error(getErrorMessage(error)); }
  };
  const items = stores?.items || [];
  return <section className="user-page"><div className="page-heading"><div><h1>Stores</h1><p>Find a store and share your experience.</p></div></div><div className="table-controls"><SearchBar value={query.search} onSearch={updateSearch} placeholder="Search stores by name or address" /><SortDropdown sort={query.sort} order={query.order} options={[{ value: 'name', label: 'Name' }, { value: 'rating', label: 'Rating' }]} onSortChange={(sort) => setQuery((current) => ({ ...current, sort, page: 1 }))} onOrderChange={(order) => setQuery((current) => ({ ...current, order, page: 1 }))} /></div>{storesLoading ? <Loader label="Loading stores..." skeleton count={6} /> : items.length ? <div className="store-grid">{items.map((store) => <StoreCard key={store.id} store={store} onRate={handleRate} ratingPending={ratingStoreId === store.id} />)}</div> : <EmptyState title="No stores found." description="Try a different name or address." />}<Pagination currentPage={stores?.currentPage || 1} totalPages={stores?.totalPages || 0} totalItems={stores?.totalItems || 0} limit={query.limit} onPageChange={(page) => setQuery((current) => ({ ...current, page }))} onLimitChange={(limit) => setQuery((current) => ({ ...current, limit, page: 1 }))} /></section>;
}

export default UserStores;
