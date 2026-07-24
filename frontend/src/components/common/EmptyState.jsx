function EmptyState({ title = 'Nothing to show', description = 'Try changing your search or filters.' }) {
  return <div className="empty-state"><strong>{title}</strong><span>{description}</span></div>;
}

export default EmptyState;
