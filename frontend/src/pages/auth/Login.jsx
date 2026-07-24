import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest } from '../../api/auth.js';
import { getApiError, getRolePath } from '../../features/auth/authUtils.js';
import { saveStoredAuth } from '../../features/auth/authStorage.js';
import { loginSuccess, setLoading } from '../../features/auth/authSlice.js';

function Login() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [apiError, setApiError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  if (user) return <Navigate to={getRolePath(user.role)} replace />;

  const onSubmit = async (values) => {
    setApiError('');
    dispatch(setLoading(true));
    try {
      const { data } = await loginRequest(values);
      const auth = data.data;
      saveStoredAuth(auth);
      dispatch(loginSuccess(auth));
      navigate(location.state?.from?.pathname || getRolePath(auth.user.role), { replace: true });
    } catch (error) {
      setApiError(getApiError(error));
      dispatch(setLoading(false));
    }
  };

  return (
    <section className="auth-card">
      <h1>Welcome back</h1><p>Sign in to your account.</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Email<input type="email" {...register('email', { required: 'Email is required.' })} /></label>
        {errors.email && <span className="field-error">{errors.email.message}</span>}
        <label>Password<input type="password" {...register('password', { required: 'Password is required.' })} /></label>
        {errors.password && <span className="field-error">{errors.password.message}</span>}
        {apiError && <p className="form-error">{apiError}</p>}
        <button className="button" disabled={isSubmitting} type="submit">{isSubmitting ? 'Signing in…' : 'Login'}</button>
      </form>
      <p>Need an account? <Link to="/register">Register</Link></p>
    </section>
  );
}

export default Login;
