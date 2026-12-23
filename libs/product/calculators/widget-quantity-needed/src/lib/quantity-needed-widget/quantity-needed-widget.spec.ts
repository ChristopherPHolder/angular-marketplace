import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PageState } from '@marketplace/core/page-state/util';
import { CHOSEN_QUANTITY } from '@marketplace/entities/listing/model';
import { mountOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { QuantityNeededWidget } from './quantity-needed-widget';

const TILES = {
  says: { covers: 1.5, 'price-steps': ['10 | 15'] },
  fields: { covers: { unit: 'm²' } },
  listing: {
    price: { amount: 20, currency: 'EUR' },
    quantity: 40,
    saleMode: 'fixed-price' as const,
  },
  options: {
    asks: [
      { name: 'length', label: 'Length', unit: 'm', standard: 4 },
      { name: 'width', label: 'Width', unit: 'm', standard: 3 },
      { name: 'cutting', label: 'For cutting', unit: '%', standard: 10 },
    ],
    multiplies: ['length', 'width'],
    spare: 'cutting',
    field: 'covers',
    unit: 'm²',
  },
};

describe(QuantityNeededWidget, () => {
  it('counts packs of tiles for a floor, and takes them', async () => {
    mountOnListing(QuantityNeededWidget, TILES);
    await expect
      .poll(readResult)
      .toBe('Packs 9 Together 12 m² Left over 0.3 m² Price for all €180');

    await userEvent.click(screen.getByRole('button', { name: 'Take 9' }));

    expect(
      await screen.findByRole('button', { name: '9 chosen' }),
    ).toBeTruthy();
    expect(TestBed.inject(PageState).get(CHOSEN_QUANTITY)).toBe(9);
  });

  it('knows that many of them are cheaper', async () => {
    mountOnListing(QuantityNeededWidget, TILES);

    setLength(await screen.findByRole('slider', { name: 'Length' }), 5);

    await expect
      .poll(readResult)
      .toBe('Packs 11 Together 15 m² Price for all €165');
  });

  it('says when there are not that many', async () => {
    mountOnListing(QuantityNeededWidget, TILES);

    setLength(await screen.findByRole('slider', { name: 'Length' }), 50);

    expect(
      await screen.findByText(/The seller has only 40 of them/),
    ).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('counts bottles for a party', async () => {
    mountOnListing(QuantityNeededWidget, {
      listing: { price: { amount: 12, currency: 'EUR' }, quantity: 60 },
      options: {
        asks: [
          { name: 'guests', label: 'Guests', standard: 20 },
          { name: 'glasses', label: 'Glasses for each', standard: 2 },
        ],
        multiplies: ['guests', 'glasses'],
        enoughFor: 6,
        one: 'Bottles',
        needed: 'Glasses',
        takes: false,
      },
    });

    await expect
      .poll(readResult)
      .toBe('Bottles 7 Glasses 40 Left over 2 Price for all €84');
  });

  it('gives its place back when nobody knows how far one goes', async () => {
    const { host } = mountOnListing(QuantityNeededWidget, {
      ...TILES,
      says: {},
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readResult = async () => wordsOf(await screen.findByRole('status'));
  const setLength = (slider: HTMLElement, value: number) =>
    fireEvent.input(slider, { target: { value: String(value) } });
});
