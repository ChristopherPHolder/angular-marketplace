import { TestBed } from '@angular/core/testing';
import { BagStore } from './bag-store';

describe(BagStore, () => {
  it('totals items from different marketplaces', () => {
    const { bag } = createBagWithSkiffAndComet();

    expect(bag.total()).toBe(350);
  });

  it('holds each item once', () => {
    const { bag, skiff } = createBagWithSkiffAndComet();

    bag.add(skiff);

    expect(bag.count()).toBe(2);
  });

  it('removes an item', () => {
    const { bag, skiff } = createBagWithSkiffAndComet();

    bag.remove(skiff.id);

    expect(bag.items()).toEqual([expect.objectContaining({ name: 'Comet' })]);
  });

  function createBagWithSkiffAndComet() {
    const bag = TestBed.inject(BagStore);
    const skiff = { id: 'boat-1', name: 'Skiff', price: 100 };
    bag.add(skiff);
    bag.add({ id: 'horse-1', name: 'Comet', price: 250 });
    return { bag, skiff };
  }
});
