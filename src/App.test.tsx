import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routers } from './routes/routes';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    const router = createMemoryRouter(routers, {
      initialEntries: ['/'],
    });

    render(<RouterProvider router={router} />);
    expect(screen.getByRole('heading', { name: /Rick & Morty/iu })).toBeInTheDocument();
  });

  it('renders the starting heading', () => {
    const router = createMemoryRouter(routers, {
      initialEntries: ['/about'],
    });

    render(<RouterProvider router={router} />);
    expect(screen.getByText(/about project/iu)).toBeInTheDocument();
  });

  it('renders the starting heading', async () => {
    const router = createMemoryRouter(routers, {
      initialEntries: ['/characters'],
    });

    render(<RouterProvider router={router} />);
    expect(await screen.findByText(/characters page/iu)).toBeInTheDocument();
  });
});
