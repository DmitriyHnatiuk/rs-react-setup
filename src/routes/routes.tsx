import { createBrowserRouter, redirect, type RouteObject } from 'react-router-dom';

import { characterDetailLoader, charactersLoader } from '../loaders';

import { shouldRevalidateCharacterDetail } from '../loaders/characterDetailLoader';
import AboutPage from '../pages/AboutPage/AboutPage';
import AppLayout from '../pages/AppLayout';
import CharacterDetail from '../pages/CharactersPage/CharacterDetail/CharacterDetail';
import { CharacterDetailError } from '../pages/CharactersPage/CharacterDetail/CharacterDetailError';
import CharactersPage from '../pages/CharactersPage/CharactersPage';
import ErrorPage from '../pages/Error/ErrorPage';

export const ROUTERS = Object.freeze({ CHARACTERS: 'characters', ABOUT: 'about' });

export const routers: RouteObject[] = [
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => redirect(ROUTERS.CHARACTERS),
      },
      {
        path: ROUTERS.CHARACTERS,
        Component: CharactersPage,
        loader: charactersLoader,
        children: [
          {
            path: ':id',
            Component: CharacterDetail,
            loader: characterDetailLoader,
            shouldRevalidate: shouldRevalidateCharacterDetail,
            errorElement: <CharacterDetailError />,
          },
        ],
      },
      { path: ROUTERS.ABOUT, Component: AboutPage },
    ],
  },
];

export const router = createBrowserRouter(routers);
