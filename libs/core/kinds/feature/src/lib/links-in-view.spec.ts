import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  SpeculativeLink,
  withSpeculativeLinkPreloading,
} from '@rx-angular/speculative-link';
import { screen } from '@testing-library/dom';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { RenderingRules } from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { NextAddress } from './pages';
import { pagesOf } from './pages-of';

describe('a link that can be seen', () => {
  it('prepares the page and what it is about', async () => {
    const { downloads, asked, look } = showLink();
    expect(downloads).toEqual([]);

    look();

    await expect.poll(() => downloads).toEqual(['category']);
    await expect.poll(() => asked).toEqual([{ id: 'demo:7', params: {} }]);
  });

  it('prepares the page alone where a market wants only that', async () => {
    const { downloads, asked, look } = showLink({ ahead: 'code' });

    look();

    await expect.poll(() => downloads).toEqual(['category']);
    expect(asked).toEqual([]);
  });

  it('is not even watched where a market wants none of it', async () => {
    const { isWatched } = showLink({ ahead: 'nothing' });
    await screen.findByRole('link');

    expect(isWatched()).toBe(false);
  });

  function showLink(rendering?: RenderingRules) {
    const browser = fakeIntersectionObserver();
    onTestFinished(browser.restore);
    const downloads: string[] = [];
    const asked: NextAddress[] = [];
    const routes = pagesOf({ domain: 'shop/categories', isAlwaysOn: true }, [
      {
        page: 'own',
        name: 'category',
        title: 'Category',
        needsId: true,
        ahead: (address) => asked.push(address),
        load: async () => {
          downloads.push('category');
          return Links;
        },
      },
    ]);
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ ...marketMother.homes(), rendering }),
        provideRouter(
          [
            {
              path: ':market',
              children: [
                {
                  path: 'shop/categories',
                  loadChildren: async () => routes,
                },
              ],
            },
          ],
          withSpeculativeLinkPreloading(),
        ),
        provideWidgetRegistryFake(),
        provideLayouts([]),
        { provide: ErrorReporter, useValue: { report: () => undefined } },
      ],
    });
    TestBed.createComponent(Links).detectChanges();
    const link = screen.getByRole('link');
    return {
      downloads,
      asked,
      look: () => browser.scrollTo(link),
      isWatched: () => browser.isWatching(link),
    };
  }
});

@Component({
  selector: 'core-links',
  imports: [MarketLink, SpeculativeLink],
  template: `<a
    coreMarketLink="shop/categories/demo:7"
    #to="coreMarketLink"
    [speculativeLink]="to.ahead()"
    >Bikes</a
  >`,
})
class Links {}
