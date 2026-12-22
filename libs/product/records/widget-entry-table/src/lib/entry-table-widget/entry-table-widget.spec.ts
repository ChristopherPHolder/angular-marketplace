import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { EntryTableWidget } from './entry-table-widget';

const RECORD = {
  says: {
    entries: ['1 | Low tide | 4.5', '2 | Night bus | 3.25', '3 | Harbour | 6'],
  },
  fields: {
    entries: {
      type: 'table',
      settings: {
        columns: [
          { label: 'No.', type: 'number' },
          { label: 'Song' },
          { name: 'length', label: 'Length', type: 'number', unit: 'min' },
        ],
      },
    },
  },
  options: { sums: ['length'] },
};

describe(EntryTableWidget, () => {
  it('knows how long the songs of a record are together', async () => {
    mountOnListing(EntryTableWidget, RECORD);

    expect(await readRows()).toEqual([
      '1 Low tide 4.5 min',
      '2 Night bus 3.25 min',
      '3 Harbour 6 min',
      'Together 13.75 min',
    ]);
  });

  it('sorts by any column', async () => {
    mountOnListing(EntryTableWidget, RECORD);
    const header = await screen.findByRole('columnheader', { name: 'Length' });

    await userEvent.click(within(header).getByRole('button'));

    await expect
      .poll(async () => (await readRows())[0])
      .toBe('2 Night bus 3.25 min');
  });

  it('searches the spare parts of a machine', async () => {
    mountOnListing(EntryTableWidget, {
      says: { parts: ['Belt | B-12', 'Filter | F-7', 'Belt, wide | B-14'] },
      fields: {
        parts: {
          type: 'table',
          settings: { columns: [{ label: 'Part' }, { label: 'Number' }] },
        },
      },
      options: { field: 'parts', searchFrom: 3, first: 1 },
    });
    expect(await readRows()).toEqual(['Belt B-12']);

    const search = screen.getByRole('searchbox');
    await userEvent.type(search, 'belt');
    await expect.poll(readRows).toEqual(['Belt B-12', 'Belt, wide B-14']);

    await userEvent.type(search, ' round');
    await expect.poll(readRows).toEqual(['Nothing here has these words']);
  });

  it('gives its place back without a line', async () => {
    const { host } = mountOnListing(EntryTableWidget, { ...RECORD, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readRows = async () =>
    wordsOfAll((await screen.findAllByRole('row')).slice(1));
});
