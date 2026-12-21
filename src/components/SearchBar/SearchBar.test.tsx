import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import SearchBar from './SearchBar';

const navigateMock = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

describe('SearchBar', () => {
  beforeEach(() => {
    navigateMock.mockClear();
  });

  it('render search bar', () => {
    render(
      <MemoryRouter>
        <SearchBar />
      </MemoryRouter>,
    );

    const input = screen.getByPlaceholderText(/by name/iu);
    expect(input).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'Morty' } });
    expect(input).toHaveValue('Morty');

    fireEvent.change(input, { target: { value: 'Morty' } });
    const link = screen.getByRole('link', { name: /search/iu });
    expect(link).toHaveAttribute('href', '/?name=Morty');

    fireEvent.change(input, { target: { value: '' } });
    expect(input).toHaveValue('');
    expect(link).toHaveAttribute('href', '/');
  });

  it('navigates on Enter with query and on empty input', () => {
    render(
      <MemoryRouter>
        <SearchBar />
      </MemoryRouter>,
    );

    const input = screen.getByPlaceholderText(/by name/iu);

    fireEvent.change(input, { target: { value: 'Morty' } });

    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });
    expect(navigateMock).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(navigateMock).toHaveBeenCalledTimes(1);

    fireEvent.change(input, { target: { value: '' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(navigateMock).toHaveBeenCalledTimes(2);
  });
});
