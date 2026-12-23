import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PriceSpread } from './price-spread';

const PRICES = [800, 900, 1000, 1100, 1200];
const RANGE = { low: 900, middle: 1000, high: 1100, count: 5 };

describe(PriceSpread, () => {
  it('marks our price between the cheapest and the most expensive one', async () => {
    const element = mountSpread(1000);

    await expect
      .poll(
        () =>
          element.querySelector<HTMLElement>('.ask')?.style.insetInlineStart,
      )
      .toBe('50%');
    expect(
      screen.getByText('In the middle').nextElementSibling?.textContent,
    ).toBe('€1,000');
  });

  it('makes room for a price below all others', async () => {
    const element = mountSpread(600);

    await expect
      .poll(() => element.querySelector<HTMLElement>('.half')?.style.inlineSize)
      // From 900 to 1,100 on a line from 600 to 1,200.
      .toMatch(/^33\.3/);
  });

  function mountSpread(ask: number): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    return TestBed.createComponent(PriceSpread, {
      bindings: [
        inputBinding('prices', () => PRICES),
        inputBinding('range', () => RANGE),
        inputBinding('ask', () => ask),
      ],
    }).nativeElement;
  }
});
