import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEYS } from '@/config/constants';
import { SubmitComplaintPage } from '@/pages/SubmitComplaintPage';

function renderSubmitPage() {
  return render(
    <MemoryRouter initialEntries={['/submit']}>
      <SubmitComplaintPage />
    </MemoryRouter>,
  );
}

describe('SubmitComplaintPage validation & persistence', () => {
  it('shows validation errors when submitting an empty form', async () => {
    const user = userEvent.setup();
    renderSubmitPage();

    await user.click(screen.getByRole('button', { name: 'Submit Complaint' }));

    expect(screen.getByText(/Please review \d+ required fields/)).toBeInTheDocument();
    expect(screen.getByText('Enter a short, clear title summarizing the complaint.')).toBeInTheDocument();
    expect(screen.getByText('Choose the category that best matches this issue.')).toBeInTheDocument();
    expect(screen.getByText('Enter an email address for status updates.')).toBeInTheDocument();
  });

  it('submits a valid complaint, persists it, and displays confirmation reference ID', async () => {
    const user = userEvent.setup();
    renderSubmitPage();

    await user.type(
      screen.getByLabelText(/Complaint Title/),
      'Leaking pipe under kitchen sink',
    );
    await user.selectOptions(screen.getByLabelText(/Category/), 'plumbing');
    await user.type(
      screen.getByLabelText(/Location \/ Unit \/ Landmark/),
      'Block B, Unit 204',
    );
    await user.type(
      screen.getByLabelText(/Description/),
      'Water has been steadily dripping under the kitchen sink P-trap since last night.',
    );
    await user.type(screen.getByLabelText(/Full Name/), 'Asha Patel');
    await user.type(screen.getByLabelText(/Email Address/), 'asha@example.com');
    await user.click(
      screen.getByRole('checkbox', {
        name: /I confirm these details are accurate/,
      }),
    );

    await user.click(screen.getByRole('button', { name: 'Submit Complaint' }));

    expect(screen.getByText('Complaint Submitted Successfully')).toBeInTheDocument();
    expect(screen.getByText(/^FX-\d{4}-\d{4}$/)).toBeInTheDocument();

    const stored = JSON.parse(
      window.localStorage.getItem(STORAGE_KEYS.submittedComplaints) ?? '[]',
    );
    expect(stored).toHaveLength(1);
    expect(stored[0].title).toBe('Leaking pipe under kitchen sink');
  });

  it('auto-saves draft fields across remounts', async () => {
    const user = userEvent.setup();
    const { unmount } = renderSubmitPage();

    await user.type(screen.getByLabelText(/Complaint Title/), 'Flickering lobby light');
    unmount();

    renderSubmitPage();
    expect(screen.getByLabelText(/Complaint Title/)).toHaveValue('Flickering lobby light');
  });
});
