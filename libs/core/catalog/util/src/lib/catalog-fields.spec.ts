import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { CatalogFields } from './catalog-fields';

describe(CatalogFields, () => {
  it('has every field of the catalog once', () => {
    const rooms = { name: 'rooms', label: 'Rooms', type: 'number' };
    const deck = { name: 'deck', label: 'Deck', type: 'text' };
    const catalog = {
      flat: { label: 'Flat', attributes: [rooms] },
      houseboat: { label: 'Houseboat', attributes: [rooms, deck] },
    };
    TestBed.inject(MarketStore).use(mergeConfiguration({ catalog }));

    expect(TestBed.inject(CatalogFields).attributes()).toEqual([rooms, deck]);
  });
});
