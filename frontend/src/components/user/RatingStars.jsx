function RatingStars({ value = 0, onChange, disabled = false, label = 'Rating' }) {
  return <div className="rating-stars" aria-label={label}>{[1, 2, 3, 4, 5].map((star) => <button type="button" key={star} disabled={disabled || !onChange} className={star <= value ? 'star filled' : 'star'} onClick={() => onChange?.(star)} aria-label={`${star} star${star > 1 ? 's' : ''}`}>★</button>)}</div>;
}

export default RatingStars;
