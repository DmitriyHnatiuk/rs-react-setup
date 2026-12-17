import { render, screen } from '@testing-library/react';

import { Badge } from './Badge';

describe('Badge', () => {
  it('render Badge error variant', () => {
    render(<Badge variant="error">Error</Badge>);

    const badge = screen.getByText('Error');
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain('error');
  });

  it('render Badge accent variant', () => {
    render(<Badge>About Project</Badge>);

    const badge = screen.getByText('About Project');
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain('accent');
  });
});
