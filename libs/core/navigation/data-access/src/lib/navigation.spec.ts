import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  marketMother,
  provideMarket,
  useMarket,
} from '@marketplace/core/configuration/testing';
import { signIn, userMother } from '@marketplace/core/session/testing';
import { Navigation } from './navigation';

describe(Navigation, () => {
  it('leaves out what a visitor may not open', () => {
    const { getLabels } = createNavigation();

    expect(getLabels()).toEqual(['Search', 'Bag']);
  });

  it('adds what somebody may open once they sign in', () => {
    const { getLabels } = createNavigation();
    expect(getLabels()).toEqual(['Search', 'Bag']);

    signIn(userMother.seller({ permissions: ['listing.publish'] }));

    expect(getLabels()).toEqual(['Search', 'Bag', 'Sell']);
  });

  it('follows the market when it switches something off', () => {
    const { getLabels } = createNavigation();
    expect(getLabels()).toEqual(['Search', 'Bag']);

    useMarket(marketMother.sneakers({ modules: [] }));

    expect(getLabels()).toEqual(['Search']);
  });

  it('opens a page in the current market', async () => {
    const { navigation } = createNavigation();

    await navigation.open('search?q=lamp');

    expect(TestBed.inject(Router).url).toBe('/sneakers/search?q=lamp');
  });

  function createNavigation() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(marketMother.sneakers()),
        provideRouter([{ path: '**', component: Page }]),
      ],
    });
    const navigation = TestBed.inject(Navigation);
    return {
      navigation,
      getLabels: () => navigation.items().map(({ label }) => label),
    };
  }

  @Component({ template: '' })
  class Page {}
});
