import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { CustomersLinks } from '../customers-links/customers-links';

describe(CustomersLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountCustomersLinks('insights/customers');

    expect(
      await screen.findByRole('link', { name: 'Repeat buyers' }),
    ).toHaveProperty('pathname', '/wheels/insights/customers/repeat-buyers');
    expect(screen.queryByRole('link', { name: 'Customers' })).toBeNull();
  });

  function mountCustomersLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(CustomersLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});
