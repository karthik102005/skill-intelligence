import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LandingMarkup from '../pages/markup/LandingMarkup';

describe('LandingMarkup', () => {
  it('labels sample dashboard data and does not render JavaScript fragments', () => {
    const { container } = render(<LandingMarkup />);

    expect(screen.getByText('Illustrative preview — sample data')).toBeInTheDocument();
    expect(container.textContent).not.toContain('})();');
    expect(container.textContent).not.toContain('});');
  });
});
