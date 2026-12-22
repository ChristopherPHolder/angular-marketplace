import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { DatedLogWidget } from './dated-log-widget';

const VAN = {
  says: {
    history: [
      '2019-03-02 | First service | 21000',
      '2022-05-10 | New clutch | 64000',
      '2023-01-15 | Test passed | 58000',
    ],
  },
  fields: {
    history: {
      type: 'table',
      settings: {
        columns: [
          { label: 'Day', type: 'date' },
          { label: 'What' },
          { label: 'Mileage', type: 'number', unit: 'km' },
        ],
      },
    },
  },
  options: { gapMonths: 24, grows: true },
};

describe(DatedLogWidget, () => {
  it('tells what happened to a van, and what is odd about it', async () => {
    mountOnListing(DatedLogWidget, VAN);

    expect(wordsOfAll(await screen.findAllByRole('listitem'))).toEqual([
      'Test passed Jan 15, 2023 Mileage: 58,000 km Mileage was higher before',
      'New clutch May 10, 2022 Mileage: 64,000 km Nothing was written down for 3 years before',
      'First service Mar 2, 2019 Mileage: 21,000 km',
    ]);
  });

  it('lists the owners of a painting in the order they had it', async () => {
    mountOnListing(DatedLogWidget, {
      says: { owners: ['1931 | The painter', '1978 | A family in Ghent'] },
      fields: {
        owners: {
          type: 'table',
          settings: { columns: [{ label: 'Since' }, { label: 'Owner' }] },
        },
      },
      options: { field: 'owners', order: 'oldest' },
      design: 'table',
    });

    expect(wordsOfAll(await screen.findAllByRole('row'))).toEqual([
      'Since Owner',
      '1931 The painter',
      '1978 A family in Ghent',
    ]);
  });

  it('starts with a few', async () => {
    mountOnListing(DatedLogWidget, { ...VAN, options: { first: 1 } });
    expect(await screen.findAllByRole('listitem')).toHaveLength(1);

    await userEvent.click(screen.getByRole('button', { name: 'Show all 3' }));

    await expect.poll(() => screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('gives its place back when nothing was written down', async () => {
    const { host } = mountOnListing(DatedLogWidget, { ...VAN, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
