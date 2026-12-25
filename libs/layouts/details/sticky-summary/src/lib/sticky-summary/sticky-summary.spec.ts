import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { StickySummary } from './sticky-summary';

describe(StickySummary, () => {
  it('has the summary and what to do before the long read', async () => {
    mountTemplate(StickySummary, 'details');

    const actions = await screen.findByRole('group', { name: 'Actions' });

    expect(actions.textContent).toBe('the actions');
    expect(actions.compareDocumentPosition(screen.getByText('the main'))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
});
