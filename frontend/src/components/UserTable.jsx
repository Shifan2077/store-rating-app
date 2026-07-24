import DataTable from './common/DataTable.jsx';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'address', label: 'Address' },
  { key: 'role', label: 'Role' },
  { key: 'createdAt', label: 'Created', render: (user) => new Date(user.createdAt).toLocaleDateString() },
];

function UserTable(props) { return <DataTable columns={columns} emptyMessage="No users found." {...props} />; }

export default UserTable;
