import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Money } from '@marketplace/toolkit/money';
import { TaxesStore } from './taxes-store';

describe(TaxesStore, () => {
  it('takes the rate of the country it goes to', () => {
    expect(createStore().estimate(euros(100), 'DE', 'NL')).toMatchObject({
      percent: 21,
      tax: euros(21),
      duties: euros(0),
      total: euros(121),
    });
  });

  it('adds duties for something dear from outside, and taxes them too', () => {
    expect(createStore().estimate(euros(1000), 'NO', 'DE')).toMatchObject({
      duties: euros(40),
      tax: euros(197.6),
      total: euros(1237.6),
    });
  });

  it('lets small things through the border', () => {
    expect(createStore().estimate(euros(150), 'CH', 'DE').duties).toEqual(
      euros(0),
    );
  });

  it('has an answer for countries it does not know', () => {
    expect(createStore().estimate(euros(10), 'XX', 'XX').percent).toBe(20);
  });

  function createStore() {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    return TestBed.inject(TaxesStore);
  }
});

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });
