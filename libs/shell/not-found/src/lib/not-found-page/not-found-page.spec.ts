import { RESPONSE_INIT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { NotFoundPage } from './not-found-page';

describe(NotFoundPage, () => {
  it('leads back into the market somebody is in', () => {
    mount([provideMarket({ market: 'shoes' })]);

    expect(linkTo('Back to the start')).toBe('/shoes');
    expect(linkTo('Search')).toBe('/shoes/search/results');
  });

  it('leads to every market outside of one', () => {
    mount();

    expect(linkTo('See all demo markets')).toBe('/');
  });

  it('answers with the status that search engines go by', () => {
    const response: ResponseInit = {};

    mount([{ provide: RESPONSE_INIT, useValue: response }]);

    expect(response.status).toBe(404);
  });

  const linkTo = (name: string) =>
    screen.getByRole('link', { name }).getAttribute('href');

  function mount(providers: unknown[] = []) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), providers],
    });
    TestBed.createComponent(NotFoundPage).autoDetectChanges();
  }
});
