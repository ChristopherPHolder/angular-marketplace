import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { MarketScale } from './market-scale';

const market = { low: 80, middle: 90, high: 100, count: 8 };

describe(MarketScale, () => {
  it('says the same as it draws', () => {
    showScale({ now: 120, next: 93 });

    expect(
      screen.getByRole('img', {
        name: 'Costs €120, and €93 is better. Usual is €80 to €100.',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('has nothing to say when the price is fine', () => {
    showScale({ now: 90 });

    expect(
      screen.getByRole('img', { name: 'Costs €90. Usual is €80 to €100.' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function showScale({ now, next }: { now: number; next?: number }) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', currency: 'EUR' })],
    });
    TestBed.createComponent(MarketScale, {
      bindings: [
        inputBinding('market', () => market),
        inputBinding('now', () => now),
        inputBinding('next', () => next),
        inputBinding('currency', () => 'EUR'),
      ],
    }).detectChanges();
  }
});
