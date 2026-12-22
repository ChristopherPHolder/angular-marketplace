import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { userMother } from './user-mother';

/** Among the providers of a test that starts with somebody signed in. */
export function provideSignedInUser(
  user: SessionUser = userMother.buyer(),
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => inject(Session).use(user)),
  ]);
}

/** During a test, such as when somebody signs in halfway. */
export function signIn(user: SessionUser = userMother.buyer()): SessionUser {
  TestBed.inject(Session).use(user);
  return user;
}

export function signOut(): void {
  TestBed.inject(Session).use(undefined);
}
