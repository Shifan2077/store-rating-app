import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerRequest } from '../../api/auth.js';
import { getApiError, getRolePath } from '../../features/auth/authUtils.js';
import { saveStoredAuth } from '../../features/auth/authStorage.js';
import { loginSuccess, setLoading } from '../../features/auth/authSlice.js';

function Register() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  if (user) return <Navigate to={getRolePath(user.role)} replace />;

  const onSubmit = async (values) => {
    setApiError('');
    dispatch(setLoading(true));
    try {
      const { data } = await registerRequest(values);
      const auth = data.data;
      saveStoredAuth(auth);
      dispatch(loginSuccess(auth));
      navigate(getRolePath(auth.user.role), { replace: true });
    } catch (error) {
      setApiError(getApiError(error));
      dispatch(setLoading(false));
    }
  };

  return (
    <section className="auth-card">
      <h1>Create an account</h1><p>All registrations create a normal user account.</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Full name<input {...register('name', { required: 'Name is required.', minLength: { value: 5, message: 'Name must be at least 5 characters.' }, maxLength: { value: 60, message: 'Name must not exceed 60 characters.' } })} /></label>
        {errors.name && <span className="field-error">{errors.name.message}</span>}
        <label>Email<input type="email" {...register('email', { required: 'Email is required.' })} /></label>
        {errors.email && <span className="field-error">{errors.email.message}</span>}
        <label>Address<textarea rows="3" {...register('address', { required: 'Address is required.', maxLength: { value: 400, message: 'Address must not exceed 400 characters.' } })} /></label>
        {errors.address && <span className="field-error">{errors.address.message}</span>}
        <label>Password<input type="password" {...register('password', { required: 'Password is required.', minLength: { value: 8, message: 'Password must be at least 8 characters.' }, maxLength: { value: 16, message: 'Password must not exceed 16 characters.' }, pattern: { value: /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/, message: 'Use one uppercase and one special character.' } })} /></label>
        {errors.password && <span className="field-error">{errors.password.message}</span>}
        {apiError && <p className="form-error">{apiError}</p>}
        <button className="button" disabled={isSubmitting} type="submit">{isSubmitting ? 'Creating account…' : 'Register'}</button>
      </form>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </section>
  );
}

export default Register;
