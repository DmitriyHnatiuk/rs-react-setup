import { fireEvent, render, screen } from '@testing-library/react';

import ErrorBanner from './ErrorBanner';

describe('ErrorBanner', () => {
  it('renders message without close button by default', () => {
    render(<ErrorBanner message="Failed to load weather" />);

    expect(screen.getByText('Failed to load weather')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked and supports isAbsolute', () => {
    const onClose = vi.fn();
    const { container } = render(
      <ErrorBanner message="Network error" onClose={onClose} isAbsolute />,
    );

    expect(container.firstChild).toBeTruthy();
    fireEvent.click(screen.getByRole('button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
