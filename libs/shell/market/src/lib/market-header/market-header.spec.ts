import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { SignOut } from '@marketplace/shell/backend';
import { MarketHeader } from './market-header';

describe(MarketHeader, () => {
  it('steps back while somebody pays, and comes back afterwards', async () => {
    const router = mountHeader();
    await router.navigateByUrl('/shoes');
    expect(shown()).toEqual(['a search', 'an account']);

    await router.navigateByUrl('/shoes/purchase/checkout');
    expect(shown()).toEqual([]);
    expect(screen.getByRole('link', { name: 'Shoes' })).toBeTruthy();

    await router.navigateByUrl('/shoes');
    expect(shown()).toEqual(['a search', 'an account']);
  });

  function shown(): readonly string[] {
    TestBed.tick();
    return [
      ...(screen.queryByRole('search', { hidden: true }) ? ['a search'] : []),
      ...(screen.queryByRole('link', { name: 'Sign in' })
        ? ['an account']
        : []),
    ];
  }

  function mountHeader(): Router {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'shoes', name: 'Shoes' }),
        { provide: SignOut, useValue: { run: () => Promise.resolve() } },
        provideWidgetRegistryFake(),
        provideRouter([
          { path: 'shoes', component: Page },
          {
            path: 'shoes/purchase/checkout',
            component: Page,
            data: { isCalm: true },
          },
        ]),
      ],
    });
    TestBed.createComponent(MarketHeader);
    return TestBed.inject(Router);
  }

  @Component({ template: '' })
  class Page {}
});
