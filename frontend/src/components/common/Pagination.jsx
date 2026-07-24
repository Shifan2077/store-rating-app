const getPageNumbers = (currentPage, totalPages) => {
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, start + 4);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
};

function Pagination({ currentPage = 1, totalPages = 0, totalItems = 0, limit = 10, onPageChange, onLimitChange }) {
  const start = totalItems ? (currentPage - 1) * limit + 1 : 0;
  const end = Math.min(currentPage * limit, totalItems);

  return (
    <div className="pagination">
      <span>Showing {start}-{end} of {totalItems} entries</span>
      {onLimitChange && <label className="rows-per-page">Rows <select value={limit} onChange={(event) => onLimitChange(Number(event.target.value))}><option value={10}>10</option><option value={20}>20</option><option value={50}>50</option></select></label>}
      <div className="page-buttons">
        <button type="button" disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>Previous</button>
        {getPageNumbers(currentPage, totalPages).map((page) => <button className={page === currentPage ? 'active-page' : ''} type="button" key={page} onClick={() => onPageChange(page)}>{page}</button>)}
        <button type="button" disabled={currentPage >= totalPages || totalPages === 0} onClick={() => onPageChange(currentPage + 1)}>Next</button>
      </div>
    </div>
  );
}

export default Pagination;
