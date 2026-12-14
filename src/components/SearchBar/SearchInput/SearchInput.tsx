import style from './style.module.css';

type PropsType = {
  search: string;
  handlerChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isError: boolean;
};

export default function SearchInput({ search, handlerChange, isError }: PropsType) {
  return (
    <input
      type="text"
      id="search-bar"
      name="city"
      className={`${style.searchInput} ${isError ? style.searchInputError : ''}`}
      placeholder="Enter city name..."
      value={search}
      onChange={handlerChange}
    />
  );
}
