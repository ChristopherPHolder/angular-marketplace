import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { FactTableWidget } from './fact-table-widget';

const BOAT = {
  says: { length: 12, draught: 1.8, berths: 6, log: ['2025 | Refit'] },
  fields: {
    length: { label: 'Length', type: 'measurement', unit: 'm' },
    draught: { label: 'Draught', type: 'measurement', unit: 'm' },
    berths: { label: 'Berths', type: 'number' },
    log: { label: 'Log', type: 'table' },
  },
};

describe(FactTableWidget, () => {
  it('shows everything about a boat that fits on a line', async () => {
    mountOnListing(FactTableWidget, BOAT);

    expect(await readFacts()).toEqual([
      'Length 12 m',
      'Draught 1.8 m',
      'Berths 6',
    ]);
  });

  it('turns only the measures into feet, and remembers that', async () => {
    const { recall } = mountOnListing(FactTableWidget, BOAT);

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Imperial' }),
    );

    await expect
      .poll(readFacts)
      .toEqual(['Length 39.4 ft', 'Draught 5.91 ft', 'Berths 6']);
    expect(recall('units')).toBe('imperial');
  });

  it('shows of a book what the market chose, in its order', async () => {
    mountOnListing(FactTableWidget, {
      says: { pages: 320, language: 'Dutch', print: 'Second' },
      fields: { pages: { label: 'Pages' }, language: { label: 'Language' } },
      options: { fields: ['language', 'pages', 'binding'] },
      design: 'tiles',
    });

    expect(await readFacts()).toEqual(['Language Dutch', 'Pages 320']);
    expect(screen.queryByRole('radio')).toBeNull();
  });

  it('keeps a long list short until somebody wants all of it', async () => {
    mountOnListing(FactTableWidget, { ...BOAT, options: { first: 2 } });
    expect(await readFacts()).toHaveLength(2);

    await userEvent.click(screen.getByRole('button', { name: 'Show all 3' }));

    await expect.poll(readFacts).toHaveLength(3);
  });

  it('gives its place back when nothing is filled in', async () => {
    const { host } = mountOnListing(FactTableWidget, { ...BOAT, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readFacts = async () => {
    const terms = await screen.findAllByRole('term');
    return wordsOfAll(terms.map((term) => term.closest('div') ?? term));
  };
});
