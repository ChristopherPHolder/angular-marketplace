import { TestBed } from '@angular/core/testing';
import { AuthenticationFake } from '@marketplace/core/authentication/testing';
import { Session } from '@marketplace/core/session/util';
import { provideSecurityFakes } from './provide-security-fakes';

describe(provideSecurityFakes, () => {
  it.each([true, false])(
    'starts with somebody confirmed: %s',
    (isConfirmed) => {
      TestBed.configureTestingModule({
        providers: [provideSecurityFakes({ isConfirmed })],
      });

      expect(TestBed.inject(AuthenticationFake).isIdentityConfirmed()).toBe(
        isConfirmed,
      );
      expect(TestBed.inject(Session).isSignedIn()).toBe(true);
    },
  );
});
