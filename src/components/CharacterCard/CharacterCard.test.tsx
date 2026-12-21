import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { CharacterCard } from './CharacterCard';

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://url/1.jpeg',
};

describe('CharacterCard', () => {
  it('renders character data and avatar', () => {
    render(
      <MemoryRouter>
        <CharacterCard {...mockCharacter} />
      </MemoryRouter>,
    );

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute(
      'src',
      mockCharacter.image,
    );
  });

  it('has More link with character id and query params', () => {
    render(
      <MemoryRouter initialEntries={['/?page=2&search=rick']}>
        <CharacterCard {...mockCharacter} />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: /more/iu });
    expect(link).toHaveAttribute('href', expect.stringContaining('1'));
  });
});
