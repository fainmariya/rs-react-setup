import type { RouteObject } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { catalogLoader } from './loaders/catalog-loader';
import { ItemPage } from './pages/ItemPage';
import { CatalogPage } from './pages/CatalogPage';
import { RouteError } from './components/RouteError';
import { itemLoader } from './loaders/item-loader';
import { Loading } from './components/Loading';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        element: <CatalogPage />,
        path: 'catalog',
        loader: catalogLoader,
        hydrateFallbackElement: <Loading />,
        errorElement: <RouteError />,
        children: [
          {
            path: ':id',
            loader: itemLoader,
            element: <ItemPage />,
            errorElement: <RouteError />,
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
];
