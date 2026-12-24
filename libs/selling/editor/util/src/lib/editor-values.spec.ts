import type { Listing } from '@marketplace/entities/listing/model';
import {
  EMPTY_EDITOR,
  changedPart,
  changesBetween,
  editorValuesOf,
  readEditorValues,
  toListingDraft,
} from './editor-values';

const OWNER = { sellerId: 'demo:1', currency: 'EUR' };
const LAMP = {
  id: 'demo:1',
  type: 'lamp',
  categoryId: 'demo:2',
  title: 'Lamp',
  attributes: { watts: 9 },
  pictures: [],
  price: { amount: 40, currency: 'EUR' },
  per: 'once',
  saleMode: 'fixed-price',
  quantity: 3,
  location: {
    city: 'Harlow',
    country: 'GB',
    coordinates: { latitude: 1, longitude: 2 },
  },
} as unknown as Listing;

describe(changedPart, () => {
  it('sends only what somebody changed', () => {
    const before = editorValuesOf(LAMP);

    expect(
      changedPart(
        before,
        { ...before, amount: 35, title: ' Desk lamp ' },
        OWNER,
      ),
    ).toEqual({
      title: 'Desk lamp',
      price: { amount: 35, currency: 'EUR' },
    });
    expect(changesBetween(before, before)).toEqual([]);
  });

  it('keeps the currency of a price, and sends another one with it', () => {
    const before = {
      ...editorValuesOf(LAMP),
      currency: 'USD',
    };

    expect(changedPart(before, { ...before, amount: 35 }, OWNER)).toEqual({
      price: { amount: 35, currency: 'USD' },
    });
    expect(changedPart(before, { ...before, currency: 'EUR' }, OWNER)).toEqual({
      price: { amount: 40, currency: 'EUR' },
    });
  });

  it('empties what somebody took away', () => {
    const before = {
      ...editorValuesOf(LAMP),
      videoAddress: 'https://v.example',
    };

    expect(changedPart(before, { ...before, videoAddress: '' }, OWNER)).toEqual(
      {
        videoAddress: null,
      },
    );
  });
});

describe(toListingDraft, () => {
  it('has an end only when it is an auction', () => {
    const values = { ...EMPTY_EDITOR, endsAt: '2026-12-31' };

    expect(toListingDraft(values, OWNER).endsAt).toBeUndefined();
    expect(
      toListingDraft({ ...values, saleMode: 'auction' }, OWNER).endsAt,
    ).toBe('2026-12-31T20:00:00.000Z');
  });
});

describe(readEditorValues, () => {
  it('fills in what an older version didn’t know', () => {
    expect(readEditorValues({ title: 'Lamp' })).toEqual({
      ...EMPTY_EDITOR,
      title: 'Lamp',
    });
    expect(readEditorValues('broken')).toEqual(EMPTY_EDITOR);
  });
});
