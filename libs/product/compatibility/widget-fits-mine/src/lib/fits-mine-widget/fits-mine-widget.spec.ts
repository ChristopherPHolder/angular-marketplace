import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  readAnswer,
} from '@marketplace/product/basics/testing';
import { FitsMineWidget } from './fits-mine-widget';

const OLD = {
  id: '1',
  kind: 'bike',
  name: 'Rusty',
  says: { make: 'Norvik', year: 2012 },
};
const NEW = {
  id: '2',
  kind: 'bike',
  name: '',
  says: { make: 'Norvik', year: 2018 },
};
const BRAKES = {
  market: {
    things: {
      bike: {
        label: 'Bike',
        attributes: [
          { name: 'make', label: 'Make', type: 'text' },
          { name: 'year', label: 'Year', type: 'number' },
        ],
      },
    },
  },
  says: { fits: ['Norvik | 2016 | 2019 | Front only'] },
  fields: {
    fits: {
      type: 'table',
      settings: {
        columns: [
          { name: 'make', label: 'Make' },
          { name: 'from', label: 'From', type: 'number' },
          { name: 'to', label: 'To', type: 'number' },
          { name: 'note', label: 'Note' },
        ],
      },
    },
  },
  options: {
    kind: 'bike',
    ranges: [{ from: 'from', to: 'to', fact: 'year' }],
  },
};

describe(FitsMineWidget, () => {
  it('compares brakes with the bike somebody rides, or another of theirs', async () => {
    mountOnListing(FitsMineWidget, {
      ...BRAKES,
      remembers: { things: [NEW, OLD] },
    });
    await expect.poll(readAnswer).toBe('It fits Norvik 2018 Front only');

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Which one?' }),
      screen.getByRole('option', { name: 'Rusty' }),
    );

    await expect.poll(readAnswer).toBe('It doesn’t fit Rusty');
  });

  it('says what is missing to be sure', async () => {
    mountOnListing(FitsMineWidget, {
      ...BRAKES,
      remembers: { things: [{ ...NEW, says: { make: 'Norvik' } }] },
    });

    await expect
      .poll(readAnswer)
      .toBe('We need to know more about Norvik: Year Add that');
    await expect
      .poll(() =>
        screen.getByRole('link', { name: 'Add that' }).getAttribute('href'),
      )
      .toMatch(/add-a-thing\?thing=2&for=demo:1$/);
  });

  it('asks what somebody has, to find seeds for their garden', async () => {
    mountOnListing(FitsMineWidget, {
      market: {
        things: {
          garden: {
            label: 'Garden',
            attributes: [{ name: 'soil', label: 'Soil', type: 'text' }],
          },
        },
      },
      says: { soils: ['Sand'] },
      fields: {
        soils: {
          type: 'table',
          settings: { columns: [{ name: 'soil', label: 'Soil' }] },
        },
      },
      options: { field: 'soils', kind: 'garden' },
    });

    const ask = await screen.findByRole('link', {
      name: 'Tell us what you have',
    });
    await expect
      .poll(() => ask.getAttribute('href'))
      .toMatch(/add-a-thing\?kind=garden&for=demo:1$/);
    expect(readAnswer()).toBe('');
  });

  it('gives its place back when the seller names nothing', async () => {
    const { host } = mountOnListing(FitsMineWidget, { ...BRAKES, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
