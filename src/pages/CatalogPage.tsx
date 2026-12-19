import { Outlet, useLoaderData, useSearchParams } from 'react-router';
import { catalogLoader } from '../loaders/catalog-loader';
import { CharacterCard } from '../components/CharacterCard';
import { SearchForm } from '../components/SearchForm';

export function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = Number(searchParams.get('page') ?? '1');
  const searchName = searchParams.get('name') ?? '';

  function handlePageChange(page: number) {
    setSearchParams({
      page: String(page),
      name: searchName,
    });
  }
  function handleSearch(name: string) {
    setSearchParams({
      page: '1',
      name,
    });
  }

  return (
    <>
      <h1>Character Catalog</h1>
      <SearchForm key={searchName} initialName={searchName} onSearch={handleSearch} />
      <section>
        {' '}
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </section>
      <nav>
        <button disabled={currentPage <= 1} onClick={() => handlePageChange(currentPage - 1)}>
          Previous
        </button>
        <span>{currentPage}</span>
        <span>/</span>
        <span>{data.info.pages}</span>
        <button
          disabled={currentPage >= data.info.pages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </button>
      </nav>
      <Outlet />
    </>
  );
}
