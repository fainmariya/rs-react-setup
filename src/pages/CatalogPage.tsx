import { Outlet, useLoaderData, useSearchParams, useNavigation } from 'react-router';
import { catalogLoader } from '../loaders/catalog-loader';
import { CharacterCard } from '../components/CharacterCard';
import { SearchForm } from '../components/SearchForm';
import { Loading } from '../components/Loading';
import { Pagination } from '../components/Pagination';

export function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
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
      {isLoading && <Loading />}
      <section>
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </section>
      <Pagination
        currentPage={currentPage}
        totalPages={data.info.pages}
        onPageChange={handlePageChange}
      />
      <Outlet />
    </>
  );
}
