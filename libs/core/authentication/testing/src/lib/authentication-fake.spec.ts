import { TestBed } from '@angular/core/testing';
import { Authentication } from '@marketplace/core/authentication/data-access';
import {
  AuthenticationFake,
  provideAuthenticationFake,
} from './authentication-fake';

describe(AuthenticationFake, () => {
  it('lets in the one account it knows', async () => {
    const { authentication, fake } = createAuthentication();

    await authentication.signIn(AuthenticationFake.ACCOUNT);

    expect(fake.signedIn()).toMatchObject({ name: 'Ada Buyer' });
  });

  it('refuses a wrong password', async () => {
    const { authentication, fake } = createAuthentication();

    await expect(
      authentication.signIn({ ...AuthenticationFake.ACCOUNT, password: 'x' }),
    ).rejects.toMatchObject({ problem: 'wrong-credentials' });
    expect(fake.signedIn()).toBeUndefined();
  });

  it('asks for a code when the account is protected with one', async () => {
    const { authentication, fake } = createAuthentication();
    fake.protectWithSecondStep();

    const first = await authentication.signIn(AuthenticationFake.ACCOUNT);
    expect(fake.signedIn()).toBeUndefined();
    const second = await authentication.enterCode(AuthenticationFake.CODE);

    expect([first, second]).toEqual(['code-needed', 'signed-in']);
    expect(fake.signedIn()).toBeDefined();
  });

  it('refuses for the reason the test gives', async () => {
    const { authentication, fake } = createAuthentication();
    fake.refuse('too-many-attempts');

    await expect(
      authentication.confirmIdentity(AuthenticationFake.ACCOUNT.password),
    ).rejects.toMatchObject({ problem: 'too-many-attempts' });
  });

  function createAuthentication() {
    TestBed.configureTestingModule({
      providers: [provideAuthenticationFake()],
    });
    return {
      authentication: TestBed.inject(Authentication),
      fake: TestBed.inject(AuthenticationFake),
    };
  }
});
