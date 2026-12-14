import { render, screen } from '@testing-library/react';

import WeatherCard from './WeatherCard';

const city = {
  id: 1,
  name: 'Palermo',
  country: 'Italy',
  latitude: 38.11,
  longitude: 13.36,
  timezone: '',
};

const weather = {
  fetchedAt: '2026-12-13T16:00:00Z',
  temperature: 18.6,
  temperatureUnit: '°C',
  weatherCode: 0,
};

describe('WeatherCard', () => {
  it('renders weather card with city, temperature and actions', () => {
    render(
      <WeatherCard city={city} weather={weather}>
        <button type="button">Save</button>
      </WeatherCard>,
    );

    expect(screen.getByText('Palermo')).toBeInTheDocument();
    expect(screen.getByText('Italy')).toBeInTheDocument();
    expect(screen.getByText('19')).toBeInTheDocument();
    expect(screen.getByText('°C')).toBeInTheDocument();
    expect(screen.getByText(/Updated:/u)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });
});
