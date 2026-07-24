import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '../../components/common/Pagination.jsx';
import SearchBar from '../../components/common/SearchBar.jsx';
import SortDropdown from '../../components/common/SortDropdown.jsx';
import UserTable from '../../components/UserTable.jsx';
import { fetchUsers } from '../../features/admin/adminSlice.js';
import AdminNav from './AdminNav.jsx';

function AdminUsers() {
  const dispatch = useDispatch();
  const { users, usersLoading } = useSelector((state) => state.admin);
  const [query, setQuery] = useState({ search: '', sort: 'createdAt', order: 'desc', page: 1, limit: 10 });
  const load = useCallback(() => dispatch(fetchUsers(query)), [dispatch, query]);
  useEffect(() => { load(); }, [load]);
  const updateSearch = useCallback((search) => setQuery((current) => current.search === search ? current : { ...current, search, page: 1 }), []);
  return <section className="admin-page"><AdminNav /><div className="page-heading"><div><h1>Users</h1><p>Manage platform accounts.</p></div><Link className="button" to="/admin/users/add">Add user</Link></div><div className="table-controls"><SearchBar value={query.search} onSearch={updateSearch} placeholder="Search users" /><SortDropdown sort={query.sort} order={query.order} options={[{ value: 'name', label: 'Name' }, { value: 'email', label: 'Email' }, { value: 'role', label: 'Role' }, { value: 'createdAt', label: 'Created' }]} onSortChange={(sort) => setQuery((current) => ({ ...current, sort, page: 1 }))} onOrderChange={(order) => setQuery((current) => ({ ...current, order, page: 1 }))} /></div><UserTable rows={users?.items || []} loading={usersLoading} /><Pagination currentPage={users?.currentPage || 1} totalPages={users?.totalPages || 0} totalItems={users?.totalItems || 0} limit={query.limit} onPageChange={(page) => setQuery((current) => ({ ...current, page }))} onLimitChange={(limit) => setQuery((current) => ({ ...current, limit, page: 1 }))} /></section>;
}

export default AdminUsers;
