import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

import ErrorPage from './ErrorPage';

describe('ErrorPage', () => {
  it('renders route error status and link back to home', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <div>Home</div>,
        },
        {
          path: '/missing',
          loader: () => {
            throw new Response('Not Found', { status: 404, statusText: 'Not Found' });
          },
          errorElement: <ErrorPage />,
        },
      ],
      { initialEntries: ['/', '/missing'], initialIndex: 1 },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: /404/iu })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /back/iu }));

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/');
    });
  });
});
