import { createBrowserRouter, type LoaderFunctionArgs } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { RootLayout } from './App';

import { HomePage } from './HomePage';
import { AboutPage } from './pages/AboutPage';
import { CharactersLayout } from './features/characters/CharactersLayout';
import { CharacterDetails } from './features/characters/CharacterDetails';
import { NotFound } from './pages/NotFound';

import { getCharacter } from './features/characters/api';

function characterLoader({ params }: LoaderFunctionArgs) {
  return getCharacter(params.id!);
}

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: 'about',
          element: <AboutPage />,
        },
        {
          path: 'characters',
          element: <CharactersLayout />,
          children: [
            {
              path: 'details/:id',
              element: <CharacterDetails />,
              loader: characterLoader,
              errorElement: <p>Failed to load character</p>,
            },
          ],
        },
        {
          path: '*',
          element: <NotFound />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
