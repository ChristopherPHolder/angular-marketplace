import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { MarketIdentity } from '@marketplace/core/configuration/util';
import { TEXT_SOURCE } from '@marketplace/core/localization/data-access';
import { MarketFooter } from './market-footer';

describe(MarketFooter, () => {
  it('says that a market is a demo until it says something itself', () => {
    mountFooter();

    expect(screen.getByRole('link', { name: 'All demo markets' })).toBeTruthy();
  });

  it('shows how to reach a market and where it leads', () => {
    mountFooter({
      phone: '+52 999 555 0100',
      email: 'hello@harbour.invalid',
      profiles: [
        {
          label: 'Facebook',
          address: 'https://facebook.example/harbour',
          icon: 'facebook',
        },
      ],
      footer: {
        columns: [
          { title: 'Boats', links: [{ label: 'Yachts', path: 'search' }] },
        ],
      },
    });

    expect(screen.queryByRole('link', { name: 'All demo markets' })).toBeNull();
    expect(addressOf('+52 999 555 0100')).toBe('tel:+529995550100');
    expect(addressOf('hello@harbour.invalid')).toBe(
      'mailto:hello@harbour.invalid',
    );
    expect(addressOf('Facebook')).toBe('https://facebook.example/harbour');
    expect(
      screen.getByRole('navigation', { name: 'Boats' }).textContent,
    ).toMatch('Yachts');
  });

  it('leaves out a profile that is no website', () => {
    mountFooter({
      profiles: [{ label: 'Bad', address: 'javascript:alert(1)' }],
      footer: {},
    });

    expect(screen.queryByRole('link', { name: 'Bad' })).toBeNull();
  });

  const addressOf = (name: string) =>
    screen.getByRole('link', { name }).getAttribute('href');

  function mountFooter(identity?: MarketIdentity) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'boats', identity }),
        provideRouter([]),
        { provide: TEXT_SOURCE, useValue: {} },
      ],
    });
    TestBed.createComponent(MarketFooter);
    TestBed.tick();
  }
});
