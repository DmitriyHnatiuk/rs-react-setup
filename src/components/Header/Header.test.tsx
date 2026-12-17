import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { Header } from './Header';

describe('Header', () => {
  it('renders logo link and navigation items', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /rick & morty/iu })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
  });

  it('highlights the active link based on current route', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <Header />
      </MemoryRouter>,
    );

    const homeLink = screen.getByRole('link', { name: 'Characters' });
    const aboutLink = screen.getByRole('link', { name: 'About' });

    expect(aboutLink.className).toContain('active');
    expect(homeLink.className).not.toContain('active');
  });
});
