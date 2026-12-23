import { Service, inject, signal } from '@angular/core';
import { Authentication } from '@marketplace/core/authentication/data-access';
import { AuthenticationError } from '@marketplace/core/authentication/util';
import { WayBack } from './way-back';

/**
 * Stands before something sensitive on a page: `providers: [IdentityGate]`. It
 * is open for a few minutes after somebody confirmed that it is them. The
 * backend checks the same, so this only decides what the page shows.
 */
@Service({ autoProvided: false })
export class IdentityGate {
  private readonly wayBack = inject(WayBack);
  private readonly open = signal(inject(Authentication).isIdentityConfirmed());

  readonly isOpen = this.open.asReadonly();

  /** Goes to the page that asks for the password, and comes back here. */
  ask(): Promise<void> {
    return this.wayBack.detour('/confirm-identity');
  }

  /** Does it, and closes when that took so long that they have to confirm once more. */
  async through<T>(does: () => Promise<T>): Promise<T> {
    try {
      return await does();
    } catch (error) {
      if (error instanceof AuthenticationError && error.problem === 'expired') {
        this.open.set(false);
      }
      throw error;
    }
  }
}
