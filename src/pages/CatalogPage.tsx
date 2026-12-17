import { Outlet, useLoaderData } from 'react-router';
import { catalogLoader } from '../loaders/catalog-loader';
import { CharacterCard } from '../components/CharacterCard';

export function CatalogPage() {
  const data = useLoaderData<typeof catalogLoader>();

  return (
    <>
      <h1>Character Catalog</h1>
      <section>
        {' '}
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </section>
      <Outlet />
    </>
  );
}
