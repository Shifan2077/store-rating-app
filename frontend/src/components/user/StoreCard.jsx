import RatingStars from './RatingStars.jsx';

function StoreCard({ store, onRate, ratingPending }) {
  const hasRating = store.currentUserRating !== null;
  return <article className="store-card">
    <div><h2>{store.name}</h2><a href={`mailto:${store.email}`}>{store.email}</a><p>{store.address}</p></div>
    <div className="store-rating"><span>Average rating</span><strong>{store.averageRating ?? 'Not rated yet'}{store.averageRating !== null && ' / 5'}</strong></div>
    <div className="your-rating"><span>{hasRating ? 'Your rating — select a star to update' : 'Rate this store'}</span><RatingStars value={store.currentUserRating || 0} disabled={ratingPending} onChange={(rating) => onRate(store, rating)} label={`Rate ${store.name}`} /></div>
  </article>;
}

export default StoreCard;
