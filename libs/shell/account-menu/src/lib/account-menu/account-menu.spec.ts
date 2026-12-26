import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { SessionUser } from '@marketplace/core/session/util';
import { AccountMenu } from './account-menu';

describe(AccountMenu, () => {
  it('lets a visitor sign in and come back', () => {
    mount();

    const link = screen.getByRole('link', { name: 'Sign in' });

    expect(link.getAttribute('href')).toBe('/shoes/sign-in?returnTo=%2F');
  });

  it('offers an account next to it, where the market wants that', () => {
    const fixture = mount();
    expect(
      screen.queryByRole('link', { name: 'Create an account' }),
    ).toBeNull();

    fixture.componentRef.setInput('signUp', true);
    fixture.detectChanges();

    expect(
      screen
        .getByRole('link', { name: 'Create an account' })
        .getAttribute('href'),
    ).toBe('/shoes/account/access/register');
  });

  it('shows the places this market has', async () => {
    mount(userMother.buyer());

    expect(await places()).toEqual(['My purchases', 'My account']);
  });

  it('shows selling to those who may', async () => {
    mount(userMother.seller({ permissions: ['selling.overview.view'] }));

    expect(await places()).toContain('Sell');
  });

  it('says when somebody wants to leave', async () => {
    const leave = vi.fn();
    mount(userMother.buyer()).componentInstance.signOut.subscribe(leave);

    await open();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Sign out' }));

    expect(leave).toHaveBeenCalledOnce();
  });

  function mount(user?: SessionUser) {
    TestBed.configureTestingModule({
      providers: [
        user ? provideSignedInUser(user) : [],
        provideMarket({
          market: 'shoes',
          modules: [
            'account/access',
            'account/profile',
            'orders/overview',
            'selling/overview',
          ],
        }),
        provideRouter([]),
      ],
    });
    const fixture = TestBed.createComponent(AccountMenu);
    fixture.autoDetectChanges();
    return fixture;
  }

  async function places(): Promise<(string | undefined)[]> {
    await open();
    return screen
      .getAllByRole('menuitem')
      .filter((item) => item.matches('a'))
      .map((item) => item.textContent?.trim());
  }

  const open = () => userEvent.click(screen.getAllByRole('button')[0]);
});
