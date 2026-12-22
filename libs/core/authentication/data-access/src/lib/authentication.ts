import { Service, inject } from '@angular/core';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import {
  Credentials,
  toAuthenticationError,
} from '@marketplace/core/authentication/util';
import { SessionLoader } from '@marketplace/core/session/data-access';
import { SessionUser } from '@marketplace/core/session/util';

/** The backend says how long a confirmation lasts. */
interface Confirmation {
  /** Such as `2026-03-09T10:15:00Z`. */
  readonly until: string;
}

/**
 * Signs people in and out. Only `account` may use it; everybody else asks
 * `Session` and `Permissions`. Needs `provideSession()`.
 */
@Service()
export class Authentication {
  private readonly api = inject(ApiClient);
  private readonly session = inject(SessionLoader);
  private confirmedUntil = 0;

  /** The backend answers with a cookie that scripts can't read, and who it is. */
  async signIn(credentials: Credentials): Promise<SessionUser> {
    try {
      const user = await this.api.post<SessionUser>('session', credentials);
      this.confirmedUntil = 0;
      this.session.use(user);
      return user;
    } catch (error) {
      throw toAuthenticationError(error);
    }
  }

  /** In every tab. Rejects when the backend couldn't, because then they are still signed in. */
  async signOut(): Promise<void> {
    try {
      await this.api.delete('session');
    } catch (error) {
      const wasOver = error instanceof ApiError && error.status === 401;
      if (!wasOver) throw error;
    }
    this.confirmedUntil = 0;
    this.session.use(undefined);
  }

  /** Whether something sensitive can go ahead without asking for the password again. */
  isIdentityConfirmed(): boolean {
    return Date.now() < this.confirmedUntil;
  }

  /** Before changing a password or a payout account. The backend checks it once more. */
  async confirmIdentity(password: string): Promise<void> {
    try {
      const { until } = await this.api.post<Confirmation>(
        'session/confirmation',
        { password },
      );
      this.confirmedUntil = Date.parse(until);
    } catch (error) {
      throw toAuthenticationError(error);
    }
  }
}
