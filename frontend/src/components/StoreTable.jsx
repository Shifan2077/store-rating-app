import DataTable from './common/DataTable.jsx';

const columns = [
  { key: 'name', label: 'Store' },
  { key: 'email', label: 'Email' },
  { key: 'address', label: 'Address' },
  { key: 'rating', label: 'Rating', render: (store) => store.averageRating ?? '—' },
  { key: 'owner', label: 'Owner', render: (store) => store.owner?.name || '—' },
  { key: 'createdAt', label: 'Created', render: (store) => new Date(store.createdAt).toLocaleDateString() },
];

function StoreTable(props) { return <DataTable columns={columns} emptyMessage="No stores found." {...props} />; }

export default StoreTable;
