import { render, screen } from '@testing-library/react';

import { CityItem } from './CityItem';

describe('CityItem', () => {
  it('renders children inside list item', () => {
    render(<CityItem>Palermo</CityItem>);

    const item = screen.getByRole('listitem');
    expect(item).toHaveTextContent('Palermo');
  });
});
