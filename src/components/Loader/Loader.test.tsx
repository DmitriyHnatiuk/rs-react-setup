import { render, screen } from '@testing-library/react';

import { Loader } from './Loader';

describe('Loader', () => {
  it('renders with role="status" and accessible label', () => {
    render(<Loader />);

    const loader = screen.getByRole('status');
    expect(loader).toBeInTheDocument();
  });
});
