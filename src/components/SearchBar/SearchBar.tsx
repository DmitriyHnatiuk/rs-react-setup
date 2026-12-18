import { useState, type KeyboardEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import styles from './SearchBar.module.css';

function createSearchParams(name: string) {
  if (!name.trim()) return;
  return `?${new URLSearchParams({ name }).toString()}`;
}

export function SearchBar() {
  const [searchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(searchParams.get('name') ?? '');

  const location = useLocation();
  const navigate = useNavigate();

  const targetPath = `${location.pathname}${location.search}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      navigate(createSearchParams(inputValue) ?? targetPath);
    }
  };

  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor="character-search">
        Search characters by name
      </label>

      <input
        id="character-search"
        className={styles.input}
        type="search"
        value={inputValue}
        placeholder="Search by name..."
        onChange={(event) => setInputValue(event.target.value)}
        onKeyDown={handleKeyDown}
      />

      <Link className={styles.link} to={createSearchParams(inputValue) ?? targetPath}>
        Search
      </Link>
    </div>
  );
}

export default SearchBar;
