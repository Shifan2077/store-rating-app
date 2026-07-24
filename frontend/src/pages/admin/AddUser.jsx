import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import UserForm from '../../components/UserForm.jsx';
import { addUser } from '../../features/admin/adminSlice.js';
import { getErrorMessage } from '../../features/admin/adminService.js';
import AdminNav from './AdminNav.jsx';

function AddUser() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const submit = async (values) => { setSubmitting(true); try { await dispatch(addUser(values)).unwrap(); toast.success('User created successfully.'); navigate('/admin/users'); } catch (error) { toast.error(getErrorMessage(error)); } finally { setSubmitting(false); } };
  return <section className="admin-page"><AdminNav /><div className="page-heading"><div><h1>Add user</h1><p>Create an admin, user, or store owner account.</p></div></div><div className="form-card"><UserForm onSubmit={submit} submitting={submitting} /></div></section>;
}

export default AddUser;
