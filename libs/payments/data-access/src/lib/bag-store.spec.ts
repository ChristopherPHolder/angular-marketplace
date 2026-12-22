import { TestBed } from '@angular/core/testing';
import { BagStore } from './bag-store';

describe('BagStore', () => {
  it('adds each item once, totals them and removes them', () => {
    const bag = TestBed.inject(BagStore);
    bag.add({ id: 'boat-1', name: 'Skiff', price: 100 });
    bag.add({ id: 'boat-1', name: 'Skiff', price: 100 });
    bag.add({ id: 'horse-1', name: 'Comet', price: 250 });
    expect(bag.count()).toBe(2);
    expect(bag.total()).toBe(350);

    bag.remove('boat-1');
    expect(bag.total()).toBe(250);
  });
});
