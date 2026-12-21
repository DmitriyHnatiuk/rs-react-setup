import { render, screen } from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';
import { Footer } from './Footer';

describe('Footer', () => {
  it('renders footer with RS School React and About links', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rs school react/iu })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
