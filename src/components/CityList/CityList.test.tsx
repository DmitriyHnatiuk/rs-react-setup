import { fireEvent, render, screen } from '@testing-library/react';

import type { CityDataType } from '../../types/weather';

import CityList from './CityList';

const mockCities: CityDataType[] = [
  {
    id: 2523920,
    name: 'Palermo',
    country: 'Italy',
    latitude: 38.1157,
    longitude: 13.3615,
    timezone: '',
  },
  {
    id: 2525068,
    name: 'Catania',
    country: undefined,
    latitude: 37.5079,
    longitude: 15.083,
    timezone: '',
  },
];

describe('CityList', () => {
  it('renders nothing when list is null', () => {
    const { container } = render(<CityList list={null} onSelect={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders empty state message when list is empty', () => {
    render(<CityList list={[]} onSelect={vi.fn()} />);
    expect(screen.getByText('City not found. Please check the spelling.')).toBeInTheDocument();
  });

  it('renders cities, handles missing country fallback, and calls onSelect', () => {
    const onSelect = vi.fn();
    render(<CityList list={mockCities} onSelect={onSelect} />);

    expect(screen.getByText('Palermo')).toBeInTheDocument();
    expect(screen.getByText('Italy')).toBeInTheDocument();
    expect(screen.getByText('___')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Palermo'));
    expect(onSelect).toHaveBeenCalledWith(mockCities[0]);
  });
});
