import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ErrorBanner } from './ErrorBanner';

describe('ErrorBanner', () => {
  it('renders nothing when message is null or empty', () => {
    const { container, rerender } = render(<ErrorBanner message={null} />);
    expect(container.firstChild).toBeNull();

    rerender(<ErrorBanner message="" />);
    expect(container.firstChild).toBeNull();
  });

  it('renders error message with role="alert"', () => {
    render(<ErrorBanner message="Character not found" />);

    const alert = screen.getByRole('alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Character not found');
  });

  it('renders close button only when onClose is provided and calls it on click', () => {
    const handleClose = vi.fn();
    const { rerender } = render(<ErrorBanner message="Network error" />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(<ErrorBanner message="Network error" onClose={handleClose} />);
    const closeButton = screen.getByRole('button', { name: /Close/iu });

    fireEvent.click(closeButton);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('applies variant and positionAbsolute class when enabled', () => {
    render(<ErrorBanner message="Oops" variant="compact" isAbsolute />);

    const alert = screen.getByRole('alert');
    expect(alert.className).toContain('compact');
    expect(alert.className).toContain('positionAbsolute');
  });
});
