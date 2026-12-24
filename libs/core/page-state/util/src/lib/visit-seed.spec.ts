import { TransferState, makeStateKey } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectVisitSeed } from './visit-seed';

describe(injectVisitSeed, () => {
  const seed = () =>
    TestBed.runInInjectionContext(() => injectVisitSeed('featured'));

  it('starts with the number of the server, and has another one later', () => {
    const state = TestBed.inject(TransferState);
    state.set(makeStateKey<number>('seed:featured'), 7);

    expect(seed()).toBe(7);
    expect(seed()).toBe(7);

    TestBed.tick();
    expect(new Set([seed(), seed(), seed()]).size).toBeGreaterThan(1);
  });
});
