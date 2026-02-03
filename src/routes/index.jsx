import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { rymApi } from '../api/rymApi';
import { ROWS_PER_PAGE_TABLES } from '../utils/constants';
import SidebarLayout from '../layout/SidebarLayout';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { CircularWithValueLabel } from '../components/common';

const cache = { locations: null, episodes: null };

const HomePage = lazy(() => import('../pages/HomePage'));
const CharactersPage = lazy(() => import('../pages/CharactersPage'));
const LocationsPage = lazy(() => import('../pages/LocationsPage'));
const EpisodesPage = lazy(() => import('../pages/EpisodesPage'));

export async function charactersLoader({ request }) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  return rymApi.getCharacters(page);
}

export async function locationsLoader({ request }) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  if (!cache.locations) cache.locations = await rymApi.getAllLocations();
  const all = cache.locations;
  const total = all.length;
  const pages = Math.ceil(total / ROWS_PER_PAGE_TABLES) || 1;
  const start = (page - 1) * ROWS_PER_PAGE_TABLES;
  const results = all.slice(start, start + ROWS_PER_PAGE_TABLES);
  return { results, info: { count: total, pages } };
}

export async function episodesLoader({ request }) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  if (!cache.episodes) cache.episodes = await rymApi.getAllEpisodes();
  const all = cache.episodes;
  const total = all.length;
  const pages = Math.ceil(total / ROWS_PER_PAGE_TABLES) || 1;
  const start = (page - 1) * ROWS_PER_PAGE_TABLES;
  const results = all.slice(start, start + ROWS_PER_PAGE_TABLES);
  return { results, info: { count: total, pages } };
}

const Fallback = () => (
  <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
    <CircularWithValueLabel />
  </Box>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <SidebarLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Fallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'personajes',
        element: (
          <Suspense fallback={<Fallback />}>
            <CharactersPage />
          </Suspense>
        ),
        loader: charactersLoader,
        errorElement: (
          <Box>
            <Typography color="error">No se pudieron cargar los personajes.</Typography>
            <Button component={Link} to="/">Volver al inicio</Button>
          </Box>
        ),
      },
      {
        path: 'ubicaciones',
        element: (
          <Suspense fallback={<Fallback />}>
            <LocationsPage />
          </Suspense>
        ),
        loader: locationsLoader,
        errorElement: (
          <Box>
            <Typography color="error">No se pudieron cargar las ubicaciones.</Typography>
            <Button component={Link} to="/">Volver al inicio</Button>
          </Box>
        ),
      },
      {
        path: 'episodios',
        element: (
          <Suspense fallback={<Fallback />}>
            <EpisodesPage />
          </Suspense>
        ),
        loader: episodesLoader,
        errorElement: (
          <Box>
            <Typography color="error">No se pudieron cargar los episodios.</Typography>
            <Button component={Link} to="/">Volver al inicio</Button>
          </Box>
        ),
      },
    ],
  },
]);

export function Routes() {
  return <RouterProvider router={router} />;
}

export default Routes;
