import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { StickySummary } from './sticky-summary';

describe(StickySummary, () => {
  it('places every slot once', async () => {
    mountTemplate(StickySummary, 'details');

    await expect
      .poll(readPlaced)
      .toEqual(['summary', 'actions', 'side', 'media', 'main', 'related']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(StickySummary, 'details', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('has the summary and what to do before the long read', async () => {
    mountTemplate(StickySummary, 'details');

    const actions = await screen.findByRole('group', { name: 'Actions' });

    expect(actions.textContent).toBe('the actions');
    expect(actions.compareDocumentPosition(screen.getByText('the main'))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });
});
