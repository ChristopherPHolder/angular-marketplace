import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, RouterOutlet, provideRouter } from '@angular/router';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  Interactions,
  defineInteraction,
} from '@marketplace/core/interactions/util';
import { screen } from '@testing-library/dom';
import { provideInteractions } from './provide-interactions';

const OPENING = defineInteraction({
  name: 'opening-a-listing',
  choices: ['page', 'side-panel', 'quick-view'],
  standard: 'page',
});

describe(provideInteractions, () => {
  it('uses the choices of the page that is open', async () => {
    const { goTo, readPage } = mountMarket();

    await goTo('/homes/search');
    await expect.poll(readPage).toBe('Cards open: quick-view');

    await goTo('/homes');
    await expect.poll(readPage).toBe('Cards open: side-panel');
  });

  function mountMarket() {
    TestBed.configureTestingModule({
      providers: [
        provideInteractions(),
        provideRouter([
          {
            path: ':market',
            children: [
              { path: '', component: Page },
              {
                path: 'search',
                resolve: { page: async () => 'search-results' },
                component: Page,
              },
            ],
          },
        ]),
      ],
    });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        interactions: { 'opening-a-listing': 'side-panel' },
        pages: {
          'search-results': {
            template: 'table',
            slots: {},
            interactions: { 'opening-a-listing': 'quick-view' },
          },
        },
      }),
    );
    TestBed.createComponent(Market);
    return {
      goTo: (url: string) => TestBed.inject(Router).navigateByUrl(url),
      readPage: () => screen.queryByText(/^Cards open/)?.textContent,
    };
  }
});

@Component({
  selector: 'core-market',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class Market {}

@Component({
  selector: 'core-page',
  template: `<p>Cards open: {{ interactions.choice(opening) }}</p>`,
})
class Page {
  protected readonly interactions = inject(Interactions);
  protected readonly opening = OPENING;
}
