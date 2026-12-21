import { useState, type SubmitEvent } from 'react';
import './SearchForm.css';

interface SearchFormProps {
  initialName: string;
  onSearch: (name: string) => void;
}
export function SearchForm({ initialName, onSearch }: SearchFormProps) {
  const [searchValue, setSearchValue] = useState(initialName);
  function handleSearchSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(searchValue);
  }
  return (
    <form className="search-form" onSubmit={handleSearchSubmit}>
      <input
        className="search-form__input"
        placeholder="Search characters..."
        aria-label="Search characters"
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
      />
      <button className="search-form__button" type="submit">
        Search
      </button>
    </form>
  );
}
