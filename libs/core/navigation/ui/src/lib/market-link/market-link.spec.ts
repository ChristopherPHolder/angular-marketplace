import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  marketMother,
  provideMarket,
  useMarket,
} from '@marketplace/core/configuration/testing';
import { MarketLink } from './market-link';

describe(MarketLink, () => {
  it('leads to a page in the current market', async () => {
    mountLink('search?type=house');

    await expect.poll(getAddress).toBe('/homes/search?type=house&from=home');
  });

  it('follows another path and another market', async () => {
    const { path } = mountLink('search');
    await expect.poll(getAddress).toBe('/homes/search?from=home');

    path.set('offers');
    await expect.poll(getAddress).toBe('/homes/offers?from=home');

    useMarket(marketMother.cars());
    await expect.poll(getAddress).toBe('/cars/offers?from=home');
  });

  it('opens the page without loading the app again', async () => {
    mountLink('search');
    await expect.poll(getAddress).toBe('/homes/search?from=home');

    await userEvent.click(screen.getByRole('link'));

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/homes/search?from=home');
  });

  function getAddress() {
    return screen.getByRole('link').getAttribute('href');
  }

  function mountLink(start: string) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(marketMother.homes()),
        provideRouter([{ path: '**', component: Page }]),
      ],
    });
    const path = signal(start);
    TestBed.createComponent(Page, { bindings: [inputBinding('path', path)] });
    return { path };
  }
});

@Component({
  selector: 'core-page',
  imports: [MarketLink],
  template: `
    <a [coreMarketLink]="path()" [marketLinkParams]="{ from: 'home' }">Go</a>
  `,
})
class Page {
  readonly path = input('');
}
