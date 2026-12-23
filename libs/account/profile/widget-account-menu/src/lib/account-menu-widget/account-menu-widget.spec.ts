import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { signIn } from '@marketplace/core/session/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { AccountMenuWidget } from './account-menu-widget';

describe(AccountMenuWidget, () => {
  it('says where somebody is, also on a page below it', async () => {
    await openMenu('/shoes/orders/history/order/demo:1');

    const open = await screen.findByRole('link', { current: 'page' });
    expect(open.textContent).toBe('Orders');
    expect(
      screen.getByRole('link', { name: 'Profile' }).getAttribute('href'),
    ).toBe('/shoes/account/profile');
  });

  it('leaves out what this market does without', async () => {
    await openMenu('/shoes/account/profile');

    await screen.findByRole('link', { name: 'Profile' });
    expect(screen.queryByRole('link', { name: 'Membership' })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Points' })).toBeNull();
  });

  it('shows visitors only what is open to them', async () => {
    await openMenu('/shoes/account/privacy', { isSignedIn: false });

    expect(
      await screen.findByRole('link', { name: 'Data and consent' }),
    ).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Profile' })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'About me' })).toBeNull();
  });

  async function openMenu(url: string, { isSignedIn = true } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'shoes',
          modules: ['orders/history', 'account/profile', 'account/privacy'],
        }),
        provideRouter([{ path: '**', component: AnyPage }]),
        provideWidget({}),
      ],
    });
    if (isSignedIn) signIn();
    await TestBed.inject(Router).navigateByUrl(url);
    TestBed.createComponent(AccountMenuWidget);
  }

  @Component({ template: '' })
  class AnyPage {}
});
