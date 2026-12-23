import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideSession } from '@marketplace/core/session/data-access';
import { signIn, userMother } from '@marketplace/core/session/testing';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { AccountMenu } from './account-menu';

describe(AccountMenu, () => {
  it('lets a visitor sign in and come back', () => {
    mount();

    const link = screen.getByRole('link', { name: 'Sign in' });

    expect(link.getAttribute('href')).toBe('/shoes/sign-in?returnTo=%2F');
  });

  it('shows the places this market has', async () => {
    mount(userMother.buyer());

    expect(await places()).toEqual(['My purchases', 'My account']);
  });

  it('shows selling to those who may', async () => {
    mount(userMother.seller({ permissions: ['selling.overview.view'] }));

    expect(await places()).toContain('Sell');
  });

  it('signs out', async () => {
    const api = mount(userMother.buyer());
    api.onDelete('session', undefined);

    await leave();

    await expect.poll(() => TestBed.inject(Session).isSignedIn()).toBe(false);
  });

  it("says so when somebody is still signed in after that didn't work", async () => {
    mount(userMother.buyer()).fail('DELETE', 'session', 503, 'Busy');

    await leave();

    await expect
      .poll(() => TestBed.inject(Notifications).open())
      .toMatchObject([{ topic: 'session.not-ended' }]);
    expect(TestBed.inject(Session).isSignedIn()).toBe(true);
  });

  function mount(user?: SessionUser): ApiClientFake {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        { provide: ErrorReporter, useValue: { report: vi.fn() } },
        provideSession(),
        provideMarket({
          market: 'shoes',
          modules: ['orders/overview', 'account/profile', 'selling/overview'],
        }),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet('session', null);
    if (user) signIn(user);
    const fixture = TestBed.createComponent(AccountMenu);
    fixture.autoDetectChanges();
    return api;
  }

  async function places(): Promise<(string | undefined)[]> {
    await open();
    return screen
      .getAllByRole('menuitem')
      .filter((item) => item.matches('a'))
      .map((item) => item.textContent?.trim());
  }

  async function leave(): Promise<void> {
    await open();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Sign out' }));
  }

  const open = () => userEvent.click(screen.getAllByRole('button')[0]);
});
