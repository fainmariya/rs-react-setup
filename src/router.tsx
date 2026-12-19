import { createBrowserRouter } from 'react-router';
import { AboutPage } from './pages/AboutPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { ItemPage } from './pages/ItemPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RootLayout } from './layouts/RootLayout';
import { catalogLoader } from './loaders/catalog-loader';
import { itemLoader } from './loaders/item-loader';
import { Loading } from './components/Loading';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        element: <CatalogPage />,
        path: 'catalog',
        loader: catalogLoader,
        hydrateFallbackElement: <Loading />,
        children: [
          {
            path: ':id',
            loader: itemLoader,
            element: <ItemPage />,
          },
        ],
      },
      {
        index: true,
        element: <HomePage />,
      },
      {
        element: <AboutPage />,
        path: 'about',
      },
      {
        element: <NotFoundPage />,
        path: '*',
      },
    ],
  },
]);
