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

  it('leaves out what nobody chose', async () => {
    mountLink('search');

    await expect.poll(getAddress).toBe('/homes/search?from=home');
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

  it('opens another site in a new tab, and leaves the router alone', async () => {
    const { path } = mountLink('https://harbour.example/fair?day=2');
    await expect.poll(getAddress).toBe('https://harbour.example/fair?day=2');
    const link = screen.getByRole<HTMLAnchorElement>('link');
    expect(link.target).toBe('_blank');
    expect(link.rel).toBe('noopener');

    path.set('search');

    await expect.poll(getAddress).toBe('/homes/search?from=home');
    expect(link.hasAttribute('target')).toBe(false);
    expect(link.hasAttribute('rel')).toBe(false);
  });

  it('keeps the address of another site while people move around', async () => {
    mountLink('https://harbour.example/fair');

    await TestBed.inject(Router).navigateByUrl('/homes/search');

    await expect.poll(getAddress).toBe('https://harbour.example/fair');
  });

  it.each(['javascript:alert(1)', '//harbour.example', 'data:text/html,1'])(
    'never runs or follows %s',
    async (address) => {
      mountLink(address);

      await expect.poll(getAddress).toMatch(/^\/homes\/[^/]/);
    },
  );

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
    <a
      [coreMarketLink]="path()"
      [marketLinkParams]="{ from: 'home', brand: undefined }"
      >Go</a
    >
  `,
})
class Page {
  readonly path = input('');
}
