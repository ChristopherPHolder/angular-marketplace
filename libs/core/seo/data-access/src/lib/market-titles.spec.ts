import { Component, DOCUMENT, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { provideMarketTitles } from './market-titles';
import { describePage } from './seo';

const loaded = signal<string | undefined>(undefined);

describe(provideMarketTitles, () => {
  it('writes the title of a route in the words of the market', async () => {
    const { harness, readTitle } = await openMarket();

    await harness.navigateByUrl('/questions');

    expect(readTitle()).toBe('Alle Fragen · Boote');
  });

  it('lets a page say more once it knows', async () => {
    const { harness, readTitle } = await openMarket();
    await harness.navigateByUrl('/order');
    await expect.poll(readTitle).toBe('Your order · Boote');

    loaded.set('Order 4711');

    await expect.poll(readTitle).toBe('Order 4711 · Boote');
  });

  it('keeps what a page said while only the query changes', async () => {
    const { harness, readTitle } = await openMarket();
    loaded.set('Order 4711');
    await harness.navigateByUrl('/order');
    await expect.poll(readTitle).toBe('Order 4711 · Boote');

    await harness.navigateByUrl('/order?tab=delivery');

    expect(readTitle()).toBe('Order 4711 · Boote');
  });

  async function openMarket() {
    loaded.set(undefined);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'questions', title: 'All questions', component: Questions },
          { path: 'order', title: 'Order', component: Order },
        ]),
        provideMarketTitles(),
      ],
    });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        name: 'Boote',
        texts: { 'All questions': 'Alle Fragen' },
      }),
    );
    const document = TestBed.inject(DOCUMENT);
    return {
      harness: await RouterTestingHarness.create(),
      readTitle: () => document.title,
    };
  }

  @Component({ template: '' })
  class Questions {}

  @Component({ template: '' })
  class Order {
    constructor() {
      describePage(() => ({ title: loaded() ?? 'Your order' }));
    }
  }
});
