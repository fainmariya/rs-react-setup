import { useState, type SubmitEvent } from 'react';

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
    <form onSubmit={handleSearchSubmit}>
      <input
        placeholder="Search characters..."
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
