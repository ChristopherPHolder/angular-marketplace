import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideSession } from '@marketplace/core/session/data-access';
import { signIn } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { SignOut } from './sign-out';

describe(SignOut, () => {
  it('ends the session', async () => {
    const api = setup();
    api.onDelete('session', undefined);

    await TestBed.inject(SignOut).run();

    expect(TestBed.inject(Session).isSignedIn()).toBe(false);
  });

  it("says so when somebody is still signed in after that didn't work", async () => {
    setup().fail('DELETE', 'session', 503, 'Busy');

    await TestBed.inject(SignOut).run();

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'session.not-ended' },
    ]);
    expect(TestBed.inject(Session).isSignedIn()).toBe(true);
  });

  function setup(): ApiClientFake {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        { provide: ErrorReporter, useValue: { report: vi.fn() } },
        provideSession(),
        provideMarket({ market: 'shoes' }),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet('session', null);
    signIn();
    return api;
  }
});
