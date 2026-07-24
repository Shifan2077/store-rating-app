import DataTable from '../common/DataTable.jsx';

const columns = [
  { key: 'userName', label: 'User name' },
  { key: 'userEmail', label: 'User email' },
  { key: 'rating', label: 'Rating', render: (item) => `${item.rating} / 5` },
  { key: 'ratingDate', label: 'Rating date', render: (item) => new Date(item.ratingDate).toLocaleDateString() },
];

function RatingsTable(props) {
  return <DataTable columns={columns} emptyMessage="No ratings found." getRowKey={(item) => `${item.userEmail}-${item.ratingDate}`} {...props} />;
}

export default RatingsTable;
