import EmptyState from './EmptyState.jsx';
import Loader from './Loader.jsx';

function DataTable({ columns, rows, loading, emptyMessage, getRowKey }) {
  if (loading) return <Loader label="Loading table data..." skeleton count={5} />;
  if (!rows.length) return <EmptyState title={emptyMessage} />;
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map((column) => <th key={column.key}>
          {column.label}
        </th>)}</tr></thead>
        <tbody>{rows.map((row, index) => <tr key={getRowKey?.(row, index) ?? row.id ?? index}>{columns.map((column) => <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default DataTable;
