import { ApplicationRef, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { BannersAction } from '../banners-action/banners-action';

describe(BannersAction, () => {
  it('stays in the market for a page of the market', async () => {
    mountAction('discovery/deals');

    expect(
      await screen.findByRole('link', { name: 'Have a look' }),
    ).toHaveProperty('pathname', '/wheels/discovery/deals');
  });

  it('opens another address in a new tab', async () => {
    mountAction('https://harbour.example/fair');

    const link = await screen.findByRole('link', { name: 'Have a look' });
    expect(link).toHaveProperty('href', 'https://harbour.example/fair');
    expect(link).toHaveProperty('target', '_blank');
  });

  it('is not there without an address', async () => {
    mountAction('');
    await TestBed.inject(ApplicationRef).whenStable();

    expect(screen.queryByRole('link')).toBeNull();
  });

  function mountAction(link: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(BannersAction, {
      bindings: [
        inputBinding('label', () => 'Have a look'),
        inputBinding('link', () => link),
      ],
    });
  }
});
