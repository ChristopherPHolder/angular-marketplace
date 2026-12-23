import { TestBed } from '@angular/core/testing';
import {
  AuthenticationFake,
  provideAuthenticationFake,
} from '@marketplace/core/authentication/testing';
import { Entrance } from './entrance';

const { ACCOUNT, CODE } = AuthenticationFake;

describe(Entrance, () => {
  it('lets somebody in with their password', async () => {
    const { entrance } = createEntrance();

    expect(await entrance.signIn(ACCOUNT)).toBe(true);
    expect(entrance.asks()).toBeUndefined();
  });

  it('goes from the mailbox to the app where both are needed', async () => {
    const { entrance, fake } = createEntrance();
    fake.protectWithSecondStep();

    await entrance.sendCode(ACCOUNT.email);
    expect(entrance.asks()).toBe('mail');
    expect(await entrance.enter(CODE)).toBe(false);
    expect(entrance.asks()).toBe('app');
    expect(await entrance.enter(CODE)).toBe(true);
  });

  it('stays at the same question after a wrong answer, and explains', async () => {
    const { entrance } = createEntrance();
    await entrance.sendCode(ACCOUNT.email);

    expect(await entrance.enter('000000')).toBe(false);

    expect(entrance.asks()).toBe('mail');
    expect(entrance.problem()).toBe('That doesn’t match. Have another look.');
  });

  it('says when somebody tried too often', async () => {
    const { entrance, fake } = createEntrance();
    fake.refuse('too-many-attempts');

    expect(await entrance.signIn(ACCOUNT)).toBe(false);
    expect(entrance.problem()).toContain('Too many attempts');
  });

  function createEntrance() {
    TestBed.configureTestingModule({
      providers: [Entrance, provideAuthenticationFake()],
    });
    return {
      entrance: TestBed.inject(Entrance),
      fake: TestBed.inject(AuthenticationFake),
    };
  }
});
