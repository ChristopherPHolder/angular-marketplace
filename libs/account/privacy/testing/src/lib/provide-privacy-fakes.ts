import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { ClosingState, RecordCount } from '@marketplace/account/privacy/util';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { AuthenticationFake } from '@marketplace/core/authentication/testing';
import { provideConsentFake } from '@marketplace/core/consent/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';

export interface PrivacySeed {
  readonly isSignedIn?: boolean;
  /** Whether somebody said a moment ago that it is them. */
  readonly isConfirmed?: boolean;
  readonly counts?: readonly RecordCount[];
  readonly closing?: ClosingState;
}

/** Where the backend answers. `ApiClientFake` knows what was sent there. */
export const PRIVACY_PATH = 'markets/wheels/areas/account/privacy';

/** Ada is signed in, has two orders and an address, and nothing is still open. */
export function providePrivacyFakes({
  isSignedIn = true,
  isConfirmed = true,
  counts = [
    { kind: 'order', count: 2 },
    { kind: 'address', count: 1 },
    { kind: 'bid', count: 0 },
  ],
  closing = { open: [] },
}: PrivacySeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAccessFakes(),
    ...(isSignedIn
      ? [
          provideSignedInUser({
            id: 'demo:1',
            name: 'Ada Buyer',
            permissions: [],
          }),
        ]
      : []),
    provideConsentFake(),
    provideApiClientFake(),
    provideEnvironmentInitializer(() => {
      const { password } = AuthenticationFake.ACCOUNT;
      if (isConfirmed) {
        void inject(AuthenticationFake).confirmIdentity(password);
      }
      const api = inject(ApiClientFake)
        .onGet(`${PRIVACY_PATH}/records`, counts)
        .onGet(`${PRIVACY_PATH}/closing`, closing);
      for (const { kind, count } of counts) {
        api.onGet(
          `${PRIVACY_PATH}/records/${kind}`,
          Array.from({ length: count }, (_, index) => ({
            id: `demo:${index}`,
          })),
        );
      }
    }),
  ]);
}
