import { render, screen } from '@testing-library/react';

import { PageCard } from './PageCard';

describe('PageCard', () => {
  it('renders children and applies the requested variant class', () => {
    const { container } = render(
      <PageCard variant="error">
        <p>Card content</p>
      </PageCard>,
    );

    expect(screen.getByText('Card content')).toBeInTheDocument();
    expect((container.firstChild as HTMLElement).className).toContain('error');
  });
});
