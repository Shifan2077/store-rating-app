export const getApiErrorMessage = (error) => {
  const payload = error.response?.data || (error?.success === false ? error : null);
  if (Array.isArray(payload?.errors) && payload.errors.length) {
    return payload.errors.map((item) => item.message).join(' ');
  }
  if (payload?.message) return payload.message;
  if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (!error.response) return 'Unable to reach the server. Check your connection and try again.';
  return 'Something went wrong. Please try again.';
};
