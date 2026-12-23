import { Service, inject } from '@angular/core';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import {
  Credentials,
  NewAccount,
  SentCode,
  SignInStep,
  TryPerson,
  toAuthenticationError,
} from '@marketplace/core/authentication/util';
import { SessionLoader } from '@marketplace/core/session/data-access';
import { SessionUser } from '@marketplace/core/session/util';

/** The backend says how long a confirmation lasts. */
interface Confirmation {
  /** Such as `2026-03-09T10:15:00Z`. */
  readonly until: string;
}

/** Somebody is in, or the backend wants a code from their app as well. */
type Admitted = SessionUser | { readonly needs: 'code' };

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
  signIn(credentials: Credentials): Promise<SignInStep> {
    return this.enter('session', credentials);
  }

  /** The second step: what their app shows, or one of the recovery codes. */
  enterCode(code: string): Promise<SignInStep> {
    return this.enter('session/second-step', { code });
  }

  /** The account opens with the code we send. `signInWithCode()` takes it. */
  register(account: NewAccount): Promise<SentCode> {
    return explained(this.api.post('session/accounts', account));
  }

  /** For signing in without a password. Never says whether somebody has that address. */
  sendCode(email: string): Promise<SentCode> {
    return explained(this.api.post('session/codes', { email }));
  }

  signInWithCode(email: string, code: string): Promise<SignInStep> {
    return this.enter('session/codes/redemption', { email, code });
  }

  /** Only in a demo. */
  peopleToTry(): Promise<readonly TryPerson[]> {
    return this.api.get('demo-people');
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
    const { until } = await explained(
      this.api.post<Confirmation>('session/confirmation', { password }),
    );
    this.confirmedUntil = Date.parse(until);
  }

  private async enter(path: string, proof: unknown): Promise<SignInStep> {
    const admitted = await explained(this.api.post<Admitted>(path, proof));
    if ('needs' in admitted) return 'code-needed';
    this.confirmedUntil = 0;
    this.session.use(admitted);
    return 'signed-in';
  }
}

async function explained<T>(answer: Promise<T>): Promise<T> {
  try {
    return await answer;
  } catch (error) {
    throw toAuthenticationError(error);
  }
}
