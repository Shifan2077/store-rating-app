import { useEffect, useState } from 'react';

function SearchBar({ value = '', onSearch, placeholder = 'Search...', delay = 400 }) {
  const [term, setTerm] = useState(value);

  useEffect(() => { setTerm(value); }, [value]);
  useEffect(() => {
    const timeout = setTimeout(() => onSearch(term), delay);
    return () => clearTimeout(timeout);
  }, [term, delay, onSearch]);

  return <input aria-label="Search" className="search-input" value={term} onChange={(event) => setTerm(event.target.value)} placeholder={placeholder} />;
}

export default SearchBar;
