import { Outlet } from 'react-router';

export function CatalogPage() {
  return (
    <>
      <h1>Character Catalog</h1>
      <section>Character list</section>
      <Outlet />
    </>
  );
}
