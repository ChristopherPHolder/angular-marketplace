import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { EntranceChoices } from '@marketplace/core/configuration/util';
import { AccessCard } from './access-card';

describe(AccessCard, () => {
  it('leads to the other page with a tab, where the market wants that', async () => {
    createCard({ tabs: true });

    const other = await screen.findByRole('link', {
      name: 'Create an account',
    });

    expect(other.getAttribute('href')).toBe(
      '/wheels/account/access/register?returnTo=%2Fwheels',
    );
    expect(
      screen
        .getByRole('link', { name: 'Sign in' })
        .getAttribute('aria-current'),
    ).toBe('page');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Sign in',
    );
  });

  it('has a picture behind it, and no tabs unless asked to', () => {
    const { nativeElement } = createCard({ picture: '/files/sea.jpg' });

    expect(nativeElement.querySelector('img').getAttribute('src')).toBe(
      '/files/sea.jpg',
    );
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  function createCard(entrance: EntranceChoices) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', identity: { entrance } }),
        provideRouter([]),
      ],
    });
    const fixture = TestBed.createComponent(AccessCard, {
      bindings: [
        inputBinding('heading', () => 'Sign in'),
        inputBinding('tab', () => 'sign-in'),
        inputBinding('tabParams', () => ({ returnTo: '/wheels' })),
      ],
    });
    fixture.autoDetectChanges();
    return fixture;
  }
});
