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

  it('puts what there is to read below both columns where a market wants that', async () => {
    mountTemplate(TwoColumns, 'details', { options: { reading: 'below' } });

    const actions = await screen.findByRole('group', { name: 'Actions' });
    const columns = actions.closest('.columns');

    expect(columns?.contains(screen.getByText('the media'))).toBe(true);
    expect(columns?.contains(screen.getByText('the main'))).toBe(false);
  });
});
