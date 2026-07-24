import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '../../components/common/Pagination.jsx';
import SearchBar from '../../components/common/SearchBar.jsx';
import SortDropdown from '../../components/common/SortDropdown.jsx';
import StoreTable from '../../components/StoreTable.jsx';
import { fetchStores } from '../../features/admin/adminSlice.js';
import AdminNav from './AdminNav.jsx';

function AdminStores() {
  const dispatch = useDispatch();
  const { stores, storesLoading } = useSelector((state) => state.admin);
  const [query, setQuery] = useState({ search: '', sort: 'createdAt', order: 'desc', page: 1, limit: 10 });
  const load = useCallback(() => dispatch(fetchStores(query)), [dispatch, query]);
  useEffect(() => { load(); }, [load]);
  const updateSearch = useCallback((search) => setQuery((current) => current.search === search ? current : { ...current, search, page: 1 }), []);
  return <section className="admin-page"><AdminNav /><div className="page-heading"><div><h1>Stores</h1><p>Manage registered stores and their owners.</p></div><Link className="button" to="/admin/stores/add">Add store</Link></div><div className="table-controls"><SearchBar value={query.search} onSearch={updateSearch} placeholder="Search stores" /><SortDropdown sort={query.sort} order={query.order} options={[{ value: 'name', label: 'Name' }, { value: 'email', label: 'Email' }, { value: 'rating', label: 'Rating' }, { value: 'createdAt', label: 'Created' }]} onSortChange={(sort) => setQuery((current) => ({ ...current, sort, page: 1 }))} onOrderChange={(order) => setQuery((current) => ({ ...current, order, page: 1 }))} /></div><StoreTable rows={stores?.items || []} loading={storesLoading} /><Pagination currentPage={stores?.currentPage || 1} totalPages={stores?.totalPages || 0} totalItems={stores?.totalItems || 0} limit={query.limit} onPageChange={(page) => setQuery((current) => ({ ...current, page }))} onLimitChange={(limit) => setQuery((current) => ({ ...current, limit, page: 1 }))} /></section>;
}

export default AdminStores;
