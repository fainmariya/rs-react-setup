import { Outlet, useLoaderData, useSearchParams, useNavigation, useParams } from 'react-router';
import { catalogLoader } from '../loaders/catalog-loader';
import { CharacterList } from '../components/CharacterList';
import { SearchForm } from '../components/SearchForm';
import { Loading } from '../components/Loading';
import { Pagination } from '../components/Pagination';
import './CatalogPage.css';

export function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigation = useNavigation();
  const { id } = useParams();
  const isLoading = navigation.state === 'loading';
  const currentPage = Number(searchParams.get('page') ?? '1');
  const searchName = searchParams.get('name') ?? '';

  function handlePageChange(page: number) {
    setSearchParams({ page: String(page), name: searchName });
  }

  function handleSearch(name: string) {
    setSearchParams({ page: '1', name });
  }
  return (
    <div className="catalog">
      <header className="catalog__header">
        <h1 className="catalog__title">Characters</h1>
        <SearchForm key={searchName} initialName={searchName} onSearch={handleSearch} />
      </header>
      <div className="catalog__content">
        <div className={`catalog__layout${id ? ' catalog__layout--expanded' : ''}`}>
          <div className="catalog__list">
            {isLoading && <Loading />}
            <CharacterList characters={data.results} />
            {data.info.pages > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={data.info.pages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
          {id && (
            <aside className="catalog__details">
              <Outlet />
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
