import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { moduleGuard } from './module-guard';

describe(moduleGuard, () => {
  it('opens a page of a module the market switched on', async () => {
    await openBagIn(marketMother.sneakers({ modules: ['purchase/bag'] }));

    await expect.poll(readHeading).toBe('Bag');
  });

  it('acts as if the page does not exist when it is off', async () => {
    await openBagIn(marketMother.sneakers({ modules: [] }));

    await expect.poll(readHeading).toBe('Not found');
  });

  function readHeading() {
    return screen.getByRole('heading').textContent;
  }

  async function openBagIn(market: ReturnType<typeof marketMother.sneakers>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(market),
        provideRouter([
          {
            path: 'bag',
            component: Bag,
            canMatch: [moduleGuard('purchase/bag')],
          },
          { path: '**', component: NotFound },
        ]),
      ],
    });
    await RouterTestingHarness.create('/bag');
  }

  @Component({ template: '<h1>Bag</h1>' })
  class Bag {}

  @Component({ template: '<h1>Not found</h1>' })
  class NotFound {}
});
