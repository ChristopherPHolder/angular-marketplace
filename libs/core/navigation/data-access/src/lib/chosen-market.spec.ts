import { PlatformLocation } from '@angular/common';
import { MockPlatformLocation } from '@angular/common/testing';
import { ApplicationRef, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { CHOSEN_MARKET, provideChosenMarket } from './chosen-market';

describe(provideChosenMarket, () => {
  const startAt = (address: string, market?: string) => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: ':market', children: [{ path: '**', component: Page }] },
        ]),
        provideChosenMarket(),
        { provide: CHOSEN_MARKET, useValue: market },
        {
          provide: PlatformLocation,
          useFactory: () =>
            new MockPlatformLocation({
              startUrl: `http://localhost${address}`,
            }),
        },
      ],
    });
    return {
      router: TestBed.inject(Router),
      seen: () => {
        const { pathname, search } = TestBed.inject(PlatformLocation);
        return `${pathname}${search}`;
      },
    };
  };

  it('opens the page of the chosen market at an address without it', async () => {
    const { router } = startAt('/saved?sort=price', 'boats');

    router.initialNavigation();
    await TestBed.inject(ApplicationRef).whenStable();

    expect(router.url).toBe('/boats/saved?sort=price');
  });

  it('shows addresses without the chosen market', async () => {
    const { router, seen } = startAt('/', 'boats');

    await router.navigateByUrl('/boats/listings/12?tab=photos');
    expect(seen()).toBe('/listings/12?tab=photos');

    await router.navigateByUrl('/boats');
    expect(seen()).toBe('/');
  });

  it('leaves addresses alone where nobody chose a market', async () => {
    const { router, seen } = startAt('/', undefined);

    await router.navigateByUrl('/boats/listings/12');

    expect(seen()).toBe('/boats/listings/12');
  });

  @Component({ template: '' })
  class Page {}
});
