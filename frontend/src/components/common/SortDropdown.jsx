function SortDropdown({ sort, order, options, onSortChange, onOrderChange }) {
  return <div className="sort-dropdown">
    <label>Sort by <select value={sort} onChange={(event) => onSortChange(event.target.value)}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
    <label>Order <select value={order} onChange={(event) => onOrderChange(event.target.value)}><option value="asc">Ascending</option><option value="desc">Descending</option></select></label>
  </div>;
}

export default SortDropdown;
