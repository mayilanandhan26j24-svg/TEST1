import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TrackingPage } from '@/pages/TrackingPage';

function renderTrackingPage() {
  return render(
    <MemoryRouter initialEntries={['/tracking']}>
      <TrackingPage />
    </MemoryRouter>,
  );
}

describe('TrackingPage status display & interactions', () => {
  it('displays all 6 tracking statuses and progress indicators', () => {
    renderTrackingPage();

    expect(screen.getByRole('button', { name: /All \(6\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Draft \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Submitted \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Acknowledged \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /In Progress \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Resolved \(1\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Closed \(1\)/ })).toBeInTheDocument();

    expect(screen.getAllByRole('progressbar')).toHaveLength(6);
  });

  it('advances a complaint status and posts a new comment', async () => {
    const user = userEvent.setup();
    renderTrackingPage();

    // Advance Draft ticket FX-2026-1018 to Submitted
    await user.click(screen.getByRole('button', { name: 'Move to Submitted' }));
    expect(screen.getByRole('button', { name: /Draft \(0\)/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Submitted \(2\)/ })).toBeInTheDocument();

    // Open comments for FX-2026-1018 and post a note
    const commentButtons = screen.getAllByRole('button', { name: /Comments \(/ });
    await user.click(commentButtons[0]);

    const commentInput = screen.getByRole('textbox', {
      name: 'Add a comment to FX-2026-1018',
    });
    await user.type(commentInput, 'Added balcony photo for morning check.');
    await user.click(screen.getByRole('button', { name: 'Post note' }));

    expect(screen.getByText('Added balcony photo for morning check.')).toBeInTheDocument();
  });
});
