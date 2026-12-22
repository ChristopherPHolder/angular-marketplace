import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { FamilyTreeWidget } from './family-tree-widget';

const HORSE = {
  listing: { title: 'Comet' },
  says: {
    ancestors: [
      'Luna | | Mother | 2011',
      'Rex | | Father | 2009',
      'Vega | Luna | Mother | 2002',
      'Vega | Rex | Mother | 2002',
    ],
  },
  fields: {
    ancestors: {
      type: 'table',
      settings: {
        columns: [
          { label: 'Name' },
          { label: 'Parent of' },
          { label: 'As' },
          { label: 'Born', type: 'date' },
        ],
      },
    },
  },
};

describe(FamilyTreeWidget, () => {
  it('knows where a horse comes from, and who is in it twice', async () => {
    const { read } = mountOnListing(FamilyTreeWidget, HORSE);
    await expect
      .poll(read)
      .toBe('Family tree Comet Mother Luna Mother Vega Father Rex Mother Vega');

    await userEvent.click(screen.getAllByRole('button', { name: /Vega/ })[0]);

    await expect.poll(read).toContain('Vega 2 times in this tree Born 2002');
    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(2);
  });

  it('goes back one generation at a time', async () => {
    mountOnListing(FamilyTreeWidget, { ...HORSE, options: { generations: 1 } });
    await screen.findByRole('button', { name: /Luna/ });
    expect(screen.queryByRole('button', { name: /Vega/ })).toBeNull();

    await userEvent.click(
      screen.getByRole('button', { name: 'One generation further back' }),
    );

    expect(await screen.findAllByRole('button', { name: /Vega/ })).toHaveLength(
      2,
    );
    expect(screen.queryByRole('button', { name: /further back/ })).toBeNull();
  });

  it('shows what a rose was bred from, with little to say', async () => {
    mountOnListing(FamilyTreeWidget, {
      listing: { title: 'Evening red' },
      says: { bred: ['Old crimson |', 'Hedge rose |'] },
      fields: {
        bred: {
          type: 'table',
          settings: { columns: [{ label: 'Kind' }, { label: 'Parent of' }] },
        },
      },
      options: { field: 'bred' },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Hedge rose' }),
    );

    expect(await screen.findByText('Nothing else is known')).toBeTruthy();
  });

  it('gives its place back without parents', async () => {
    const { host } = mountOnListing(FamilyTreeWidget, { ...HORSE, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
