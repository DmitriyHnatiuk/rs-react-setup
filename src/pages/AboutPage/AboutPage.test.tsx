import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('renders heading and author information', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /rick & morty spa/iu })).toBeInTheDocument();
    expect(screen.getByText(/Created by/iu)).toBeInTheDocument();
  });

  it('renders link to RS School React course', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );

    const courseLink = screen.getByRole('link', { name: /rs school react course/iu });
    expect(courseLink).toBeInTheDocument();
    expect(courseLink).toHaveAttribute('href', 'https://rs.school/courses/reactjs');
  });
});
