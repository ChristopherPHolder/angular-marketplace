import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { TwoColumns } from './two-columns';

describe(TwoColumns, () => {
  it('places every slot once', async () => {
    mountTemplate(TwoColumns, 'details');

    await expect
      .poll(readPlaced)
      .toEqual(['media', 'summary', 'actions', 'main', 'side', 'related']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(TwoColumns, 'details', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts the buttons under the summary instead of into a bar', async () => {
    mountTemplate(TwoColumns, 'details', { options: { actions: 'inline' } });

    const host = (
      await screen.findByRole('group', { name: 'Actions' })
    ).closest<HTMLElement>('layout-details-two-columns');

    await expect.poll(() => host?.dataset['actions']).toBe('inline');
  });
});
