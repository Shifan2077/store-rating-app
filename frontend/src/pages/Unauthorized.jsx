import { Link } from 'react-router-dom';

function Unauthorized() {
  return <section className="page-card"><h1>Unauthorized</h1><p>You do not have permission to open this page.</p><Link className="button" to="/">Return home</Link></section>;
}

export default Unauthorized;
