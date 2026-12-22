import { TestBed } from '@angular/core/testing';
import { BoatsStore } from './boats-store';

describe(BoatsStore, () => {
  it('lists the boats for sale', () => {
    expect(TestBed.inject(BoatsStore).listings()).toEqual([
      expect.objectContaining({ name: 'Blue Heron' }),
      expect.objectContaining({ name: 'Sea Lark' }),
    ]);
  });
});
