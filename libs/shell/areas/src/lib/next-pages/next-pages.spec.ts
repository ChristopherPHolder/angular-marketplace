import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { marketMother } from '@marketplace/core/configuration/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  pageLayout,
  provideLayouts,
} from '@marketplace/core/layout/data-access';
import { CHOSEN_MARKET } from '@marketplace/core/navigation/data-access';
import { NextAddress } from '@marketplace/core/kinds/feature';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Area } from '../mount-area';
import { pageAtOnce, provideNextPages } from './provide-next-pages';

describe(provideNextPages, () => {
  it('downloads the page behind a link somebody points at', async () => {
    const { downloads } = showLinks({ '/homes/listing/details/7': 'A house' });

    await userEvent.hover(screen.getByRole('link', { name: 'A house' }));

    await expect.poll(() => downloads).toEqual(['details']);
  });

  it('knows a page by its address without the market somebody chose', async () => {
    TestBed.overrideProvider(CHOSEN_MARKET, { useValue: 'homes' });
    const { downloads } = showLinks({ '/listing/details/7': 'A house' });

    await userEvent.hover(screen.getByRole('link', { name: 'A house' }));

    await expect.poll(() => downloads).toEqual(['details']);
  });

  it('downloads it once, whichever of its links somebody reaches', async () => {
    const { downloads } = showLinks({
      '/homes/listing/details/7': 'A house',
      '/homes/listing/details/8': 'A flat',
    });

    await userEvent.tab();
    await userEvent.tab();
    await expect.poll(() => downloads).toEqual(['details']);
  });

  it('asks for what the page is about only once somebody means it', async () => {
    const { downloads, asked } = showLinks({
      '/homes/listing/details/demo:7?sort=rent': 'A house',
    });
    await TestBed.inject(Router).navigateByUrl('/homes');
    await expect.poll(() => downloads).toEqual(['details']);
    expect(asked).toEqual([]);

    await userEvent.hover(screen.getByRole('link', { name: 'A house' }));

    await expect
      .poll(() => asked)
      .toEqual([{ id: 'demo:7', params: { sort: 'rent' } }]);
  });

  it('leaves out what is no page of this market', async () => {
    const { downloads } = showLinks({
      '/homes/listing/details/7': 'A house',
      '/wheels/listing/bikes': 'Another market',
      '/homes/listing/nothing': 'Nowhere',
    });

    await userEvent.hover(screen.getByRole('link', { name: 'Another market' }));
    await userEvent.hover(screen.getByRole('link', { name: 'Nowhere' }));
    await userEvent.hover(screen.getByRole('link', { name: 'A house' }));

    await expect.poll(() => downloads).toEqual(['details']);
  });

  it('begins with what most links lead to, once a page is open', async () => {
    const { downloads } = showLinks({
      '/homes/listing/bikes': 'Bikes',
      '/homes/listing/details/7': 'A house',
      '/homes/listing/details/8': 'A flat',
    });

    await TestBed.inject(Router).navigateByUrl('/homes');

    await expect.poll(() => downloads).toEqual(['details', 'bikes']);
  });

  it('loads the page that opens and the likely next one without waiting for the router', async () => {
    const { downloads } = showLinks(
      {
        '/homes/listing/details/7': 'A house',
        '/homes/listing/bikes': 'Bikes',
        '/homes/listing/details/8': 'A flat',
      },
      { opens: false },
    );

    await TestBed.inject(Router).navigateByUrl('/homes/listing/bikes');

    await expect.poll(() => downloads).toEqual(['bikes', 'details']);
  });

  it('waits for people who save data', async () => {
    vi.stubGlobal('navigator', { connection: { saveData: true } });
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });
    const { downloads } = showLinks({ '/homes/listing/details/7': 'A house' });

    await TestBed.inject(Router).navigateByUrl('/homes');
    screen.getByRole('link').focus();
    await TestBed.inject(Router).navigateByUrl('/homes/listing');

    expect(downloads).toEqual([]);
  });

  function showLinks(
    links: Readonly<Record<string, string>>,
    { opens = true } = {},
  ) {
    const downloads: string[] = [];
    const asked: NextAddress[] = [];
    const download = (page: string) => async () => {
      downloads.push(page);
      return Page;
    };
    const listing: Area = {
      path: 'listing',
      domains: ['bikes', 'details'],
      load: async () => [
        {
          path: 'bikes',
          loadChildren: async () => [
            {
              path: '',
              resolve: { page: pageLayout('listing/bikes/bikes') },
              loadComponent: download('bikes'),
            },
          ],
        },
        {
          path: 'details',
          loadChildren: async () => [
            {
              path: '',
              children: [
                {
                  path: ':id',
                  resolve: { page: pageLayout('listing/details/details') },
                  loadComponent: download('details'),
                  data: {
                    ahead: (address: NextAddress) => asked.push(address),
                  },
                },
              ],
            },
          ],
        },
      ],
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'homes',
            children: [
              {
                path: '',
                canMatch: [pageAtOnce],
                canActivate: [() => opens],
                children: [{ path: '**', component: Page }],
              },
            ],
          },
        ]),
        provideWidgetRegistryFake(),
        provideLayouts([]),
        { provide: ErrorReporter, useValue: { report: () => undefined } },
        provideNextPages([listing]),
      ],
    });
    TestBed.inject(MarketStore).use(marketMother.homes());

    const list = document.createElement('main');
    for (const [address, name] of Object.entries(links)) {
      const link = document.createElement('a');
      link.href = address;
      link.textContent = name;
      list.append(link);
    }
    document.body.append(list);
    onTestFinished(() => list.remove());
    return { downloads, asked };
  }
});

@Component({ selector: 'mkt-page', template: '' })
class Page {}
