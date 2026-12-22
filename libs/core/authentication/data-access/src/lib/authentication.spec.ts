import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSession } from '@marketplace/core/session/data-access';
import { userMother } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { Authentication } from './authentication';

describe(Authentication, () => {
  it('signs somebody in', async () => {
    const { authentication, api, session } = createAuthentication();
    api.onPost('session', userMother.buyer({ name: 'Ada' }));

    await authentication.signIn({ email: 'ada@mail.invalid', password: 'x' });

    expect(session.user()).toMatchObject({ name: 'Ada' });
  });

  it('keeps a visitor a visitor when the password is wrong', async () => {
    const { authentication, api, session } = createAuthentication();
    api.fail('POST', 'session', 401);

    await expect(
      authentication.signIn({ email: 'ada@mail.invalid', password: 'x' }),
    ).rejects.toMatchObject({ problem: 'wrong-credentials' });
    expect(session.isSignedIn()).toBe(false);
  });

  it('asks for the code before it lets somebody in who wants that', async () => {
    const { authentication, api, session } = createAuthentication();
    api.onPost('session', { needs: 'code' });
    api.onPost('session/second-step', userMother.buyer({ name: 'Ada' }));

    const first = await authentication.signIn({
      email: 'ada@mail.invalid',
      password: 'x',
    });
    expect(first).toBe('code-needed');
    expect(session.isSignedIn()).toBe(false);

    expect(await authentication.enterCode('123456')).toBe('signed-in');
    expect(session.user()).toMatchObject({ name: 'Ada' });
  });

  it('signs somebody in with a code from an e-mail', async () => {
    const { authentication, api, session } = createAuthentication();
    api.onPost('session/codes', {});
    api.onPost('session/codes/redemption', userMother.buyer());

    await authentication.sendCode('ada@mail.invalid');
    await authentication.signInWithCode('ada@mail.invalid', '123456');

    expect(session.isSignedIn()).toBe(true);
    expect(api.writes.at(-1)).toMatchObject({
      body: { email: 'ada@mail.invalid', code: '123456' },
    });
  });

  it('signs somebody out', async () => {
    const { authentication, api, session } = await createSignedIn();

    await authentication.signOut();

    expect(api.writes.at(-1)).toMatchObject({
      method: 'DELETE',
      path: 'session',
    });
    expect(session.isSignedIn()).toBe(false);
  });

  it("doesn't pretend that somebody is signed out", async () => {
    const { authentication, api, session } = await createSignedIn();
    api.fail('DELETE', 'session', 503, 'Busy');

    await expect(authentication.signOut()).rejects.toThrow('Busy');
    expect(session.isSignedIn()).toBe(true);
  });

  it('asks for the password again once a confirmation is over', async () => {
    vi.setSystemTime('2026-03-09T10:00:00Z');
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const { authentication, api } = await createSignedIn();
    api.onPost('session/confirmation', { until: '2026-03-09T10:15:00Z' });

    await authentication.confirmIdentity('x');
    expect(authentication.isIdentityConfirmed()).toBe(true);

    vi.setSystemTime('2026-03-09T10:15:01Z');
    expect(authentication.isIdentityConfirmed()).toBe(false);
  });

  it("doesn't pass a confirmation on to the next person", async () => {
    const { authentication, api } = await createSignedIn();
    api.onPost('session/confirmation', { until: '2999-01-01T00:00:00Z' });
    await authentication.confirmIdentity('x');

    await authentication.signOut();

    expect(authentication.isIdentityConfirmed()).toBe(false);
  });

  async function createSignedIn() {
    const created = createAuthentication();
    created.api.onPost('session', userMother.buyer());
    await created.authentication.signIn({
      email: 'ada@mail.invalid',
      password: 'x',
    });
    return created;
  }

  function createAuthentication() {
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideSession()],
    });
    return {
      authentication: TestBed.inject(Authentication),
      api: TestBed.inject(ApiClientFake),
      session: TestBed.inject(Session),
    };
  }
});
