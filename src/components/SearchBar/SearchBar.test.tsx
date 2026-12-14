import SearchBar from './SearchBar';

import { fireEvent, render, screen } from '@testing-library/react';

describe('SearchBar', () => {
  const onSearch = vi.fn();

  it('shows error if input is empty', () => {
    render(<SearchBar isLoading={false} onSearch={onSearch} />);

    fireEvent.click(screen.getByText('Search'));

    expect(screen.getByText('Please enter a city name...')).toBeDefined();
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('calls onSearch with city and unit', () => {
    render(<SearchBar isLoading={false} onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Kyiv' } });
    fireEvent.click(screen.getByText('Search'));

    expect(onSearch).toHaveBeenCalledWith({ query: 'Kyiv', unit: 'metric' });
  });
});
