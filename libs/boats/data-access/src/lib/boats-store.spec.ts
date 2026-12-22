import { TestBed } from '@angular/core/testing';
import { BoatsStore } from './boats-store';

describe('BoatsStore', () => {
  it('lists boats with unique ids', () => {
    const ids = TestBed.inject(BoatsStore)
      .listings()
      .map(({ id }) => id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
