import style from './style.module.css';

import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { UnitsType } from '../../types/weather';

import ErrorBanner from '../ErrorBanner/ErrorBanner';
import SearchInput from './SearchInput/SearchInput';
import SubmitButton from './SubmitButton/SubmitButton';
import UnitSwitch from './UnitSwitch/UnitSwitch';

type PropsType = {
  isLoading: boolean;
  onSearch: (s: string, units: UnitsType) => void;
};

export default function SearchBar({ isLoading, onSearch }: PropsType) {
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [units, setUnits] = useState<UnitsType>('metric');

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!search.trim()) return setError('Please enter a city name...');
    onSearch(search, units);
  }

  function handlerChange(e: ChangeEvent<HTMLInputElement>) {
    if (error) setError('');
    setSearch(e.target.value);
  }
  function handlerUnit(e: ChangeEvent<HTMLInputElement>) {
    setUnits(e.target.checked ? 'imperial' : 'metric');
  }
  return (
    <form className={style.searchBar} onSubmit={handleSubmit}>
      <SearchInput search={search} handlerChange={handlerChange} isError={Boolean(error)} />
      <SubmitButton isLoading={isLoading} />
      <UnitSwitch units={units} handlerUnit={handlerUnit} />

      {error && <ErrorBanner message={error} />}
    </form>
  );
}
