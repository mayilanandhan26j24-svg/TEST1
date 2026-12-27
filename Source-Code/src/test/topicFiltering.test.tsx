import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LearnPage } from '@/pages/LearnPage';

function renderLearnPage() {
  return render(
    <MemoryRouter initialEntries={['/learn']}>
      <LearnPage />
    </MemoryRouter>,
  );
}

describe('LearnPage topic filtering & bookmarking', () => {
  it('filters topics by search query and shows empty state when no match exists', async () => {
    const user = userEvent.setup();
    renderLearnPage();

    const searchInput = screen.getByRole('textbox', { name: 'Search learning topics' });
    await user.type(searchInput, 'ceiling seepage');

    await waitFor(() => {
      expect(screen.getByText('Escalating Ceiling Seepage Between Floors')).toBeInTheDocument();
      expect(screen.queryByText('Dark Corridor & Stairwell Lighting')).not.toBeInTheDocument();
    });

    await user.clear(searchInput);
    await user.type(searchInput, 'nonexistent-xyz-topic');

    await waitFor(() => {
      expect(screen.getByText('No matching topics found')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Reset filters' }));
    await waitFor(() => {
      expect(
        screen.getByText((_, element) =>
          Boolean(
            element?.tagName === 'SPAN' &&
              element.textContent?.replace(/\s+/g, ' ').trim() === 'Showing 12 of 12 topics',
          ),
        ),
      ).toBeInTheDocument();
    });
  });

  it('filters topics by category pill and difficulty level', async () => {
    const user = userEvent.setup();
    renderLearnPage();

    await user.click(screen.getByRole('button', { name: 'Plumbing' }));
    expect(
      screen.getByText((_, element) =>
        Boolean(
          element?.tagName === 'SPAN' &&
            element.textContent?.replace(/\s+/g, ' ').trim() === 'Showing 2 of 12 topics',
        ),
      ),
    ).toBeInTheDocument();

    const difficultySelect = screen.getByRole('combobox', { name: 'Filter by difficulty' });
    await user.selectOptions(difficultySelect, 'advanced');
    expect(screen.getByText('Escalating Ceiling Seepage Between Floors')).toBeInTheDocument();
    expect(screen.queryByText('Reporting a Dripping Faucet or Slow Drain')).not.toBeInTheDocument();
  });

  it('saves a topic and displays it in the Saved Items summary', async () => {
    const user = userEvent.setup();
    renderLearnPage();

    const saveButton = screen.getByRole('button', {
      name: 'Save Reporting a Dripping Faucet or Slow Drain',
    });
    await user.click(saveButton);

    expect(saveButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Filter saved' })).toBeInTheDocument();
  });
});
