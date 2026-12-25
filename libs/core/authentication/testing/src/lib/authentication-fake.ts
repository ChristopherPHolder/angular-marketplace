import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import {
  AccountSecurity,
  Authentication,
} from '@marketplace/core/authentication/data-access';
import {
  AuthenticationError,
  AuthenticationProblem,
  Credentials,
  NewAccount,
  SentCode,
  SignInStep,
  TryPerson,
} from '@marketplace/core/authentication/util';

import { AccountSecurityFake } from './account-security-fake';
import { provideCompaniesFake } from './companies-fake';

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
  /** From every e-mail, and from every app. */
  static readonly CODE = '123456';

  private readonly user = signal<{ readonly name: string } | undefined>(
    undefined,
  );
  private needsCode = false;
  private readonly registered: NewAccount[] = [];
  private tried?: Credentials;
  private isConfirmed = false;
  private problem: AuthenticationProblem | undefined;

  readonly signedIn = this.user.asReadonly();

  /** Everything is refused for this reason, until called without one. */
  refuse(problem?: AuthenticationProblem): void {
    this.problem = problem;
  }

  /** From now on, a password alone isn't enough. */
  protectWithSecondStep(): void {
    this.needsCode = true;
  }

  /** What somebody last tried to get in with. */
  getLastCredentials(): Credentials | undefined {
    return this.tried;
  }

  getRegistered(): readonly NewAccount[] {
    return this.registered;
  }

  async signIn(credentials: Credentials): Promise<SignInStep> {
    const { email, password } = credentials;
    this.tried = credentials;
    this.check(password, email);
    return this.admit();
  }

  async enterCode(code: string): Promise<SignInStep> {
    this.checkCode(code);
    this.needsCode = false;
    return this.admit();
  }

  async register(account: NewAccount): Promise<SentCode> {
    this.failIfRefused();
    this.registered.push(account);
    return {};
  }

  async sendCode(): Promise<SentCode> {
    this.failIfRefused();
    return {};
  }

  async signInWithCode(_email: string, code: string): Promise<SignInStep> {
    this.checkCode(code);
    return this.admit();
  }

  async peopleToTry(): Promise<readonly TryPerson[]> {
    return [
      { ...AuthenticationFake.ACCOUNT, name: 'Ada Buyer', role: 'buyer' },
    ];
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

  private admit(): SignInStep {
    if (this.needsCode) return 'code-needed';
    this.user.set({ name: this.registered.at(-1)?.name ?? 'Ada Buyer' });
    return 'signed-in';
  }

  private check(
    password: string,
    email: string = AuthenticationFake.ACCOUNT.email,
  ): void {
    this.failIfRefused();
    const { ACCOUNT } = AuthenticationFake;
    if (email !== ACCOUNT.email || password !== ACCOUNT.password) {
      throw new AuthenticationError('wrong-credentials');
    }
  }

  private checkCode(code: string): void {
    this.failIfRefused();
    if (code !== AuthenticationFake.CODE) {
      throw new AuthenticationError('wrong-credentials');
    }
  }

  private failIfRefused(): void {
    if (this.problem) throw new AuthenticationError(this.problem);
  }
}

export function provideAuthenticationFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AuthenticationFake,
    { provide: Authentication, useExisting: AuthenticationFake },
    AccountSecurityFake,
    { provide: AccountSecurity, useExisting: AccountSecurityFake },
    provideCompaniesFake(),
  ]);
}
