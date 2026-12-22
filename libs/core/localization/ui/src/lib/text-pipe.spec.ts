import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  ConfigurationLayer,
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Money } from '@marketplace/toolkit/money';
import { AmountPipe } from './amount-pipe';
import { DatePipe } from './date-pipe';
import { MoneyPipe } from './money-pipe';
import { NumberPipe } from './number-pipe';
import { TextPipe } from './text-pipe';

describe(TextPipe, () => {
  it('follows the market when it changes its words', async () => {
    const { useMarket } = mountOffer();
    await expect.poll(readOffer).toContain('Buy now, 2 left');

    useMarket({ texts: { 'Buy now, {count} left': 'Get it, {count} to go' } });

    await expect.poll(readOffer).toContain('Get it, 2 to go');
  });

  it('writes prices, dates and numbers again in another language', async () => {
    const { useMarket } = mountOffer();
    await expect.poll(readOffer).toContain('€1,250|Mar 9, 2026|12,000|€40');

    useMarket({ language: 'de' });

    await expect
      .poll(readOffer)
      .toContain('1.250\u00a0€|09.03.2026|12.000|40\u00a0€');
  });

  it('follows a price that changes', async () => {
    const { price } = mountOffer();
    await expect.poll(readOffer).toContain('€1,250');

    price.set({ amount: 990, currency: 'EUR' });

    await expect.poll(readOffer).toContain('€990');
  });

  it('writes nothing while there is no value yet', async () => {
    const { price } = mountOffer();
    await expect.poll(readOffer).toContain('€1,250');

    price.set(undefined);

    await expect.poll(readOffer).toContain('left||Mar');
  });

  function readOffer() {
    return screen.getByRole('article').textContent;
  }

  function mountOffer() {
    const price = signal<Money | undefined>({ amount: 1250, currency: 'EUR' });
    const useMarket = (layer: ConfigurationLayer) =>
      TestBed.inject(MarketStore).use(mergeConfiguration(layer));
    TestBed.createComponent(Offer, {
      bindings: [inputBinding('price', price)],
    });
    return { price, useMarket };
  }
});

@Component({
  selector: 'core-offer',
  imports: [AmountPipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  template: `<article>
    {{ 'Buy now, {count} left' | text: { count: 2 } }}|{{ price() | money }}|{{
      '2026-03-09T23:30:00Z' | date
    }}|{{ 12000 | number }}|{{ 40 | amount: 'money' }}
  </article>`,
})
class Offer {
  readonly price = input<Money>();
}
