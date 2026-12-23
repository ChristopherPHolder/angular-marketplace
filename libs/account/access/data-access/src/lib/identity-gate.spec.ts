import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import {
  AuthenticationFake,
  provideAuthenticationFake,
} from '@marketplace/core/authentication/testing';
import { AuthenticationError } from '@marketplace/core/authentication/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { IdentityGate } from './identity-gate';

describe(IdentityGate, () => {
  it('sends somebody to confirm, and knows the way back', async () => {
    const { gate, router } = createGate();
    await router.navigateByUrl('/wheels/account/security');

    await gate().ask();

    expect(gate().isOpen()).toBe(false);
    expect(router.url).toBe(
      '/wheels/account/access/confirm-identity?returnTo=%2Fwheels%2Faccount%2Fsecurity',
    );
  });

  it('is open once they confirmed, until that is too long ago', async () => {
    const { gate, confirm } = createGate();
    await confirm();
    expect(gate().isOpen()).toBe(true);

    const attempt = gate().through(() =>
      Promise.reject(new AuthenticationError('expired')),
    );

    await expect(attempt).rejects.toBeInstanceOf(AuthenticationError);
    expect(gate().isOpen()).toBe(false);
  });

  it('closes when another part of the backend wants to know once more', async () => {
    const { gate, confirm } = createGate();
    await confirm();

    await expect(
      gate().through(() => Promise.reject(new ApiError(403, 'Confirm first'))),
    ).rejects.toThrow();

    expect(gate().isOpen()).toBe(false);
  });

  it('stays open when only the answer was wrong', async () => {
    const { gate, confirm } = createGate();
    await confirm();

    await expect(
      gate().through(() =>
        Promise.reject(new AuthenticationError('wrong-credentials')),
      ),
    ).rejects.toThrow();

    expect(gate().isOpen()).toBe(true);
  });

  function createGate() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
        provideAuthenticationFake(),
        IdentityGate,
      ],
    });
    return {
      gate: () => TestBed.inject(IdentityGate),
      router: TestBed.inject(Router),
      confirm: () =>
        TestBed.inject(AuthenticationFake).confirmIdentity(
          AuthenticationFake.ACCOUNT.password,
        ),
    };
  }
});
