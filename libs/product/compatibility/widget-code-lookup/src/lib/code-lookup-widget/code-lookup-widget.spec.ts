import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  readAnswer,
} from '@marketplace/product/basics/testing';
import { CodeLookupWidget } from './code-lookup-widget';

const SERVICE = {
  says: { area: ['10115-10999 | 2 | 0', '14* | 5 | 25'] },
  fields: {
    area: {
      type: 'table',
      settings: {
        columns: [
          { name: 'where', label: 'Postcodes' },
          { name: 'days', label: 'Days to wait', type: 'number' },
          { name: 'extra', label: 'Extra', type: 'number', unit: '%' },
        ],
      },
    },
  },
  options: {
    field: 'area',
    reads: 'areas',
    asks: 'Your postcode',
    found: 'We come to you',
    notFound: 'We don’t come there',
    remembers: true,
  },
};

describe(CodeLookupWidget, () => {
  it('compares a part number, whatever the spaces', async () => {
    mountOnListing(CodeLookupWidget, {
      says: { codes: ['06A 115 561 B', 'W 719/30'] },
      fields: { codes: { type: 'list' } },
    });

    await ask('Your number', 'w719-30');
    await expect.poll(readAnswer).toBe('w719-30 Yes, that is this one');

    await ask('Your number', '4711');
    await expect.poll(readAnswer).toBe('4711 No, that is a different one');
  });

  it('knows where somebody comes, how soon, and remembers it', async () => {
    const { recall } = mountOnListing(CodeLookupWidget, SERVICE);

    await ask('Your postcode', '14195');

    await expect
      .poll(readAnswer)
      .toBe('14195 We come to you Days to wait 5 Extra 25%');
    expect(recall('code-areas')).toBe('14195');
  });

  it('answers right away on the next listing', async () => {
    mountOnListing(CodeLookupWidget, {
      ...SERVICE,
      remembers: { 'code-areas': '80331' },
    });

    await expect.poll(readAnswer).toBe('80331 We don’t come there');
  });

  it('gives its place back without codes', async () => {
    const { host } = mountOnListing(CodeLookupWidget);

    await expect.poll(() => host.hidden).toBe(true);
  });

  async function ask(label: string, code: string) {
    const field = await screen.findByRole('textbox', { name: label });
    await userEvent.clear(field);
    await userEvent.type(field, `${code}{Enter}`);
  }
});
