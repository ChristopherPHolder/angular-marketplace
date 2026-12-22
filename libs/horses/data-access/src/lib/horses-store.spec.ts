import { TestBed } from '@angular/core/testing';
import { HorsesStore } from './horses-store';

describe('HorsesStore', () => {
  it('lists horses with unique ids', () => {
    const ids = TestBed.inject(HorsesStore)
      .listings()
      .map(({ id }) => id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
