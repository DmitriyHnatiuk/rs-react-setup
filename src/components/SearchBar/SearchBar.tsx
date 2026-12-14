import style from './style.module.css';

import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { UnitsType } from '../../types/weather';

import { Button } from '../Button/Button';
import ErrorBanner from '../ErrorBanner/ErrorBanner';
import SearchInput from './SearchInput/SearchInput';
import UnitSwitch from './UnitSwitch/UnitSwitch';

type PropsType = {
  isLoading: boolean;
  onSearch: ({ query, unit }: { query: string; unit: UnitsType }) => void;
};

export default function SearchBar({ isLoading, onSearch }: PropsType) {
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [unit, setUnit] = useState<UnitsType>('metric');

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!search.trim()) return setError('Please enter a city name...');
    onSearch({ query: search, unit });
  }

  function handlerChange(e: ChangeEvent<HTMLInputElement>) {
    if (error) setError('');
    setSearch(e.target.value);
  }
  function handlerUnit(e: ChangeEvent<HTMLInputElement>) {
    setUnit(e.target.checked ? 'imperial' : 'metric');
  }
  return (
    <form className={style.searchBar} onSubmit={handleSubmit}>
      <SearchInput search={search} handlerChange={handlerChange} isError={Boolean(error)} />
      <Button type="submit" disabled={isLoading}>
        Search
      </Button>
      <UnitSwitch units={unit} handlerUnit={handlerUnit} />

      <ErrorBanner message={error} isAbsolute variant="compact" />
    </form>
  );
}
