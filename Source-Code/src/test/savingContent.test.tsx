import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEYS } from '@/config/constants';
import { CollectionsPage } from '@/pages/CollectionsPage';

function renderCollections() {
  return render(
    <MemoryRouter initialEntries={['/collections']}>
      <CollectionsPage />
    </MemoryRouter>,
  );
}

describe('Saved Collection feature', () => {
  it('shows an empty-state message when nothing is saved', () => {
    renderCollections();
    expect(screen.getByText('Your saved collection is empty')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore Learning Topics' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse Complaint Examples' })).toBeInTheDocument();
  });

  it('displays saved topics and examples, searches, and removes items', async () => {
    window.localStorage.setItem(
      STORAGE_KEYS.savedTopicIds,
      JSON.stringify(['topic-plumbing-leak']),
    );
    window.localStorage.setItem(
      STORAGE_KEYS.savedScenarioIds,
      JSON.stringify(['ex-dark-stairwell']),
    );

    const user = userEvent.setup();
    renderCollections();

    expect(screen.getByText('Reporting a Dripping Faucet or Slow Drain')).toBeInTheDocument();
    expect(screen.getByText('Dark 3rd-Floor Stairwell & Corridor After Dusk')).toBeInTheDocument();

    const searchInput = screen.getByRole('textbox', { name: 'Search saved items' });
    await user.type(searchInput, 'stairwell');

    await waitFor(() => {
      expect(screen.getByText('Dark 3rd-Floor Stairwell & Corridor After Dusk')).toBeInTheDocument();
      expect(screen.queryByText('Reporting a Dripping Faucet or Slow Drain')).not.toBeInTheDocument();
    });

    await user.clear(searchInput);

    const removeButton = await screen.findByRole('button', {
      name: 'Remove Reporting a Dripping Faucet or Slow Drain from saved collection',
    });
    await user.click(removeButton);

    expect(screen.queryByText('Reporting a Dripping Faucet or Slow Drain')).not.toBeInTheDocument();
    expect(screen.getByText('Dark 3rd-Floor Stairwell & Corridor After Dusk')).toBeInTheDocument();
  });
});
