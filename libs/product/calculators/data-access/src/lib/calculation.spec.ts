import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { OnListing } from '@marketplace/product/basics/data-access';
import { questions } from '@marketplace/product/calculators/util';
import { injectCalculation } from './calculation';

const ASKS = questions().read([
  { name: 'way', standard: 12_000, max: 40_000 },
  { name: 'use', field: 'consumption', standard: 7, max: 30 },
]);

describe(injectCalculation, () => {
  it('starts with what the seller and the market say', () => {
    expect(createCalculation().answers()).toEqual({ way: 12_000, use: 5 });
  });

  it('remembers for the next listing what is about people only', () => {
    const one = createCalculation();
    one.say({ way: 8000 });
    expect(one.known('consumption')).toBe(5);
    one.say({ use: 9 });
    expect(one.known('consumption')).toBe(9);
    expect(one.answers()).toEqual({ way: 8000, use: 9 });

    const next = TestBed.runInInjectionContext(() => calculate(6));

    expect(next.answers()).toEqual({ way: 8000, use: 6 });
  });

  function createCalculation() {
    TestBed.configureTestingModule({
      providers: [provideMarket(), provideBrowserStorageFake()],
    });
    return TestBed.runInInjectionContext(() => calculate(5));
  }

  const calculate = (consumption: number) => {
    const amount = signal({ value: consumption });
    return injectCalculation(
      { amount: () => amount() } as unknown as OnListing,
      () => ASKS,
    );
  };
});
