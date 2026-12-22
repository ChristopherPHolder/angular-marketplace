import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { Authentication } from '@marketplace/core/authentication/data-access';
import {
  AuthenticationError,
  AuthenticationProblem,
  Credentials,
} from '@marketplace/core/authentication/util';

type User = Awaited<ReturnType<Authentication['signIn']>>;

/**
 * Knows one account: `AuthenticationFake.ACCOUNT`. Everything else is wrong.
 * It doesn't touch `Session`: use the real `Authentication` with
 * `ApiClientFake` when the rest of the page has to notice.
 */
@Service({ autoProvided: false })
export class AuthenticationFake
  implements Pick<Authentication, keyof Authentication>
{
  static readonly ACCOUNT = {
    email: 'ada@mail.invalid',
    password: 'correct horse',
  } as const satisfies Credentials;

  private readonly user = signal<User | undefined>(undefined);
  private isConfirmed = false;
  private problem: AuthenticationProblem | undefined;

  readonly signedIn = this.user.asReadonly();

  /** Everything is refused for this reason, until called without one. */
  refuse(problem?: AuthenticationProblem): void {
    this.problem = problem;
  }

  async signIn({ email, password }: Credentials): Promise<User> {
    this.check(password, email);
    const user = { id: 'user-1', name: 'Ada Buyer', permissions: [] };
    this.user.set(user);
    return user;
  }

  async signOut(): Promise<void> {
    this.user.set(undefined);
    this.isConfirmed = false;
  }

  isIdentityConfirmed(): boolean {
    return this.isConfirmed;
  }

  async confirmIdentity(password: string): Promise<void> {
    this.check(password);
    this.isConfirmed = true;
  }

  private check(
    password: string,
    email: string = AuthenticationFake.ACCOUNT.email,
  ): void {
    if (this.problem) throw new AuthenticationError(this.problem);
    const { ACCOUNT } = AuthenticationFake;
    if (email !== ACCOUNT.email || password !== ACCOUNT.password) {
      throw new AuthenticationError('wrong-credentials');
    }
  }
}

export function provideAuthenticationFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AuthenticationFake,
    { provide: Authentication, useExisting: AuthenticationFake },
  ]);
}
