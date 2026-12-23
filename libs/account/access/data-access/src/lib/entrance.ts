import { Service, inject, signal } from '@angular/core';
import { Authentication } from '@marketplace/core/authentication/data-access';
import {
  Credentials,
  NewAccount,
  SentCode,
  SignInStep,
} from '@marketplace/core/authentication/util';
import { Attempt } from '@marketplace/core/errors/util';
import { explainAccess } from './explain-access';

/**
 * Somebody on their way in, over one page: a password or a code from an
 * e-mail, and then a code from their app if they asked for that. Each page has
 * its own: `providers: [Entrance]`. What it does answers whether they are in.
 */
@Service({ autoProvided: false })
export class Entrance {
  private readonly authentication = inject(Authentication);
  private readonly trying = new Attempt(explainAccess);
  private readonly question = signal<'mail' | 'app' | undefined>(undefined);
  private readonly mailbox = signal('');
  private readonly shown = signal<string | undefined>(undefined);

  readonly isBusy = this.trying.isBusy;
  readonly problem = this.trying.problem;
  /** Where the code comes from that they need now, if they need one. */
  readonly asks = this.question.asReadonly();
  readonly email = this.mailbox.asReadonly();
  readonly demoCode = this.shown.asReadonly();

  signIn(credentials: Credentials): Promise<boolean> {
    return this.pass(() => this.authentication.signIn(credentials));
  }

  /** @returns whether a code is on its way */
  register(account: NewAccount): Promise<boolean> {
    return this.mail(account.email, () =>
      this.authentication.register(account),
    );
  }

  sendCode(email: string): Promise<boolean> {
    return this.mail(email, () => this.authentication.sendCode(email));
  }

  /** From wherever `asks` says. */
  enter(code: string): Promise<boolean> {
    return this.pass(() =>
      this.asks() === 'app'
        ? this.authentication.enterCode(code)
        : this.authentication.signInWithCode(this.email(), code),
    );
  }

  startAgain(): void {
    this.question.set(undefined);
  }

  private mail(email: string, send: () => Promise<SentCode>): Promise<boolean> {
    return this.trying.run(async () => {
      const { code } = await send();
      this.mailbox.set(email);
      this.shown.set(code);
      this.question.set('mail');
    });
  }

  private async pass(prove: () => Promise<SignInStep>): Promise<boolean> {
    let isIn = false;
    await this.trying.run(async () => {
      isIn = (await prove()) === 'signed-in';
      this.question.set(isIn ? undefined : 'app');
    });
    return isIn;
  }
}
