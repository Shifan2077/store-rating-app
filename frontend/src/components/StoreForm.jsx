import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

function StoreForm({ owners, loadingOwners, onLoadOwners, onSubmit, submitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  useEffect(() => { onLoadOwners(); }, [onLoadOwners]);
  return (
    <form className="resource-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>Store name<input {...register('name', { required: 'Store name is required.', minLength: { value: 5, message: 'Store name must be at least 5 characters.' }, maxLength: { value: 60, message: 'Store name must not exceed 60 characters.' } })} /></label>{errors.name && <span className="field-error">{errors.name.message}</span>}
      <label>Store email<input type="email" {...register('email', { required: 'Store email is required.' })} /></label>{errors.email && <span className="field-error">{errors.email.message}</span>}
      <label>Store address<textarea rows="3" {...register('address', { required: 'Store address is required.', maxLength: { value: 400, message: 'Address must not exceed 400 characters.' } })} /></label>{errors.address && <span className="field-error">{errors.address.message}</span>}
      <label>Store owner<select disabled={loadingOwners} {...register('ownerId', { required: 'Select a store owner.' })}><option value="">{loadingOwners ? 'Loading owners…' : 'Select an owner'}</option>{owners.map((owner) => <option key={owner.id} value={owner.id}>{owner.name} — {owner.email}</option>)}</select></label>{errors.ownerId && <span className="field-error">{errors.ownerId.message}</span>}
      <button className="button" type="submit" disabled={submitting || loadingOwners}>{submitting ? 'Creating…' : 'Create store'}</button>
    </form>
  );
}

export default StoreForm;
