import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Modules } from './modules';

describe(Modules, () => {
  it('knows what the market switched on', () => {
    expect(createModules(['purchase/bag']).isOn('purchase/bag')).toBe(true);
  });

  it('treats everything else as off', () => {
    expect(createModules(['purchase/bag']).isOn('purchase/offers')).toBe(false);
  });

  function createModules(modules: readonly string[]) {
    TestBed.inject(MarketStore).use(mergeConfiguration({ modules }));
    return TestBed.inject(Modules);
  }
});
