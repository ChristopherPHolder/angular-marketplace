import { TestBed } from '@angular/core/testing';
import { HorsesStore } from './horses-store';

describe(HorsesStore, () => {
  it('lists the horses for sale', () => {
    expect(TestBed.inject(HorsesStore).listings()).toEqual([
      expect.objectContaining({ name: 'Comet' }),
      expect.objectContaining({ name: 'Juniper' }),
    ]);
  });
});
