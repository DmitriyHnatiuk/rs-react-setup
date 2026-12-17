import { createBrowserRouter, type RouteObject } from 'react-router-dom';

import AboutPage from '../pages/AboutPage/AboutPage';
import AppLayout from '../pages/AppLayout';
import CharacterDetail, {
  loader as CharacterDetailLoader,
} from '../pages/CharactersPage/CharacterDetail/CharacterDetail';
import CharactersPage from '../pages/CharactersPage/CharactersPage';
import ErrorPage from '../pages/Error/ErrorPage';

export const routers: RouteObject[] = [
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: CharactersPage,
      },
      {
        path: 'characters',
        Component: CharactersPage,
        children: [
          {
            path: ':id',
            Component: CharacterDetail,
            loader: CharacterDetailLoader,
          },
        ],
      },
      { path: 'about', Component: AboutPage },
    ],
  },
];

export const router = createBrowserRouter(routers);
