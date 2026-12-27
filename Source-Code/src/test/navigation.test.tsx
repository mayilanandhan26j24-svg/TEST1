import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Navbar } from '@/components/common/Navbar';
import { AuthProvider } from '@/contexts';

function renderNavbar(initialEntry = '/') {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Navbar />
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe('Navbar navigation', () => {
  it('renders all primary navigation links and Submit Complaint CTA', () => {
    renderNavbar('/');

    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(primaryNav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(within(primaryNav).getByRole('link', { name: 'Learn' })).toHaveAttribute('href', '/learn');
    expect(within(primaryNav).getByRole('link', { name: 'Examples' })).toHaveAttribute('href', '/examples');
    expect(within(primaryNav).getByRole('link', { name: 'Complaint Guide' })).toHaveAttribute('href', '/complaint-guide');
    expect(within(primaryNav).getByRole('link', { name: 'Saved Collection' })).toHaveAttribute('href', '/collections');
    expect(within(primaryNav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Submit Complaint' })).toHaveAttribute('href', '/submit');
  });

  it('marks the active route with aria-current="page"', () => {
    renderNavbar('/learn');
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(primaryNav).getByRole('link', { name: 'Learn' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('opens and closes the mobile menu and responds to Escape', async () => {
    const user = userEvent.setup();
    renderNavbar('/');

    const trigger = screen.getByRole('button', { name: 'Open navigation menu' });
    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });
});
