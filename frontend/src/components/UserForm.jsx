import { useForm } from 'react-hook-form';

function UserForm({ onSubmit, submitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { role: 'USER' } });
  return (
    <form className="resource-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>Name<input {...register('name', { required: 'Name is required.', minLength: { value: 5, message: 'Name must be at least 5 characters.' }, maxLength: { value: 60, message: 'Name must not exceed 60 characters.' } })} /></label>{errors.name && <span className="field-error">{errors.name.message}</span>}
      <label>Email<input type="email" {...register('email', { required: 'Email is required.' })} /></label>{errors.email && <span className="field-error">{errors.email.message}</span>}
      <label>Address<textarea rows="3" {...register('address', { required: 'Address is required.', maxLength: { value: 400, message: 'Address must not exceed 400 characters.' } })} /></label>{errors.address && <span className="field-error">{errors.address.message}</span>}
      <label>Password<input type="password" {...register('password', { required: 'Password is required.', minLength: { value: 8, message: 'Password must be at least 8 characters.' }, maxLength: { value: 16, message: 'Password must not exceed 16 characters.' }, pattern: { value: /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/, message: 'Use one uppercase and one special character.' } })} /></label>{errors.password && <span className="field-error">{errors.password.message}</span>}
      <label>Role<select {...register('role', { required: 'Role is required.' })}><option value="USER">User</option><option value="STORE_OWNER">Store owner</option><option value="ADMIN">Admin</option></select></label>
      <button className="button" type="submit" disabled={submitting}>{submitting ? 'Creating…' : 'Create user'}</button>
    </form>
  );
}

export default UserForm;
