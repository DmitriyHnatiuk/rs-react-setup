import { fireEvent, render, screen } from '@testing-library/react';
import SavedLocations from './SavedLocations';

const palermo = {
  id: '2523920',
  name: 'Palermo',
  country: 'Italy',
  latitude: 38.11,
  longitude: 13.36,
  status: 'success' as const,
  units: 'imperial' as const,
  weather: {
    fetchedAt: '2026-12-13T16:00:00Z',
    temperature: 19,
    temperatureUnit: '°C',
    weatherCode: 0,
  },
};

const rome = {
  ...palermo,
  id: '3169070',
  name: 'Rome',
  status: 'loading' as const,
  weather: { ...palermo.weather, temperature: 14 },
};

describe('SavedLocations', () => {
  it('renders empty state when no locations', () => {
    render(<SavedLocations locations={[]} onRemove={vi.fn()} onRefetch={vi.fn()} />);

    expect(screen.getByText('Saved Locations')).toBeInTheDocument();
    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('renders locations, handles loading state, and triggers callbacks', () => {
    const onRemove = vi.fn();
    const onRefetch = vi.fn();

    render(
      <SavedLocations locations={[palermo, rome]} onRemove={onRemove} onRefetch={onRefetch} />,
    );

    expect(screen.getByText('Palermo')).toBeInTheDocument();
    expect(screen.getByText('Rome')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Refreshing...' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Refetch' }));

    expect(onRefetch).toHaveBeenCalledWith(palermo);

    fireEvent.click(screen.getAllByRole('button', { name: 'Remove' })[0]);

    expect(onRemove).toHaveBeenCalledWith('2523920');
  });
});
