import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { AuthenticationFake } from '@marketplace/core/authentication/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';

/**
 * Somebody is signed in, and has just confirmed that it is them unless a test
 * says otherwise. `AccountSecurityFake` knows what happened to their account.
 */
export function provideSecurityFakes({
  isConfirmed = true,
} = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAccessFakes(),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideEnvironmentInitializer(() => {
      const { password } = AuthenticationFake.ACCOUNT;
      if (isConfirmed)
        void inject(AuthenticationFake).confirmIdentity(password);
    }),
  ]);
}
