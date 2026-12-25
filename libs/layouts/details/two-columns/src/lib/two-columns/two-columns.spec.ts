import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { TwoColumns } from './two-columns';

describe(TwoColumns, () => {
  it('puts the buttons under the summary instead of into a bar', async () => {
    mountTemplate(TwoColumns, 'details', { options: { actions: 'inline' } });

    const host = (
      await screen.findByRole('group', { name: 'Actions' })
    ).closest<HTMLElement>('layout-details-two-columns');

    await expect.poll(() => host?.dataset['actions']).toBe('inline');
  });
});
