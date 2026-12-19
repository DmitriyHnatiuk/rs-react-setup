import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

import { CharacterDetailError } from './CharacterDetailError';

describe('CharacterDetailError', () => {
  it('shows status and keeps query params in close link', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/characters/:id',
          loader: () => {
            throw new Response('', { status: 404, statusText: '' });
          },
          errorElement: <CharacterDetailError />,
        },
      ],
      { initialEntries: ['/characters/999?page=2'] },
    );

    const { container } = render(<RouterProvider router={router} />);

    expect(await screen.findByText('404: Character not found')).toBeInTheDocument();

    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/characters/?page=2');
  });

  it('shows fallback message for non-route errors', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/characters/:id',
          loader: () => {
            throw new Error('Network down');
          },
          errorElement: <CharacterDetailError />,
        },
      ],
      { initialEntries: ['/characters/1'] },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByText('Failed to load character')).toBeInTheDocument();
  });
});
