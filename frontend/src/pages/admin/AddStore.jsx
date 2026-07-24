import { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import StoreForm from '../../components/StoreForm.jsx';
import { addStore, fetchStoreOwners } from '../../features/admin/adminSlice.js';
import { getErrorMessage } from '../../features/admin/adminService.js';
import AdminNav from './AdminNav.jsx';

function AddStore() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { storeOwners, storeOwnersLoading } = useSelector((state) => state.admin);
  const [submitting, setSubmitting] = useState(false);
  const loadOwners = useCallback(() => dispatch(fetchStoreOwners()), [dispatch]);
  const submit = async (values) => { setSubmitting(true); try { await dispatch(addStore(values)).unwrap(); toast.success('Store created successfully.'); navigate('/admin/stores'); } catch (error) { toast.error(getErrorMessage(error)); } finally { setSubmitting(false); } };
  return <section className="admin-page"><AdminNav /><div className="page-heading"><div><h1>Add store</h1><p>Assign a store to an available store owner.</p></div></div><div className="form-card"><StoreForm owners={storeOwners} loadingOwners={storeOwnersLoading} onLoadOwners={loadOwners} onSubmit={submit} submitting={submitting} /></div></section>;
}

export default AddStore;
