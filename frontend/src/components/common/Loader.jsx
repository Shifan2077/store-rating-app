function Loader({ label = 'Loading...', skeleton = false, count = 3 }) {
  if (skeleton) return <div className="skeleton-list" aria-label={label}>{Array.from({ length: count }, (_, index) => <div className="skeleton" key={index} />)}</div>;
  return <div className="loader" role="status"><span className="spinner" />{label}</div>;
}

export default Loader;
