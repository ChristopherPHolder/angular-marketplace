import { Component, inject, input, signal } from '@angular/core';
import {
  Entrance,
  WayBack,
  explainAccess,
} from '@marketplace/account/access/data-access';
import {
  AccessCard,
  CodeStep,
  MAILBOX_QUESTION,
  NEW_PASSWORD,
} from '@marketplace/account/access/ui';
import { AccountSecurity } from '@marketplace/core/authentication/data-access';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';

const PASSWORD_QUESTION: FormSchema = { fields: [NEW_PASSWORD] };

/**
 * For whoever forgot their password. The code from the e-mail signs them in,
 * and for a few minutes after that the backend lets them choose a new one.
 */
@Component({
  selector: 'account-reset-password-page',
  imports: [AccessCard, CodeStep, PageLayout, SchemaForm, Slot],
  providers: [Entrance],
  templateUrl: './reset-password-page.html',
})
export class ResetPasswordPage {
  private readonly wayBack = inject(WayBack);
  private readonly security = inject(AccountSecurity);
  protected readonly entrance = inject(Entrance);

  /** Where somebody was, from the address. */
  readonly returnTo = input<string>();
  protected readonly isIn = signal(false);
  protected readonly changing = new Attempt(explainAccess);
  protected readonly mailbox = MAILBOX_QUESTION;
  protected readonly newPassword = PASSWORD_QUESTION;

  constructor() {
    describePage(() => ({ title: 'Reset your password', isPrivate: true }));
  }

  protected async ask({ email }: FormValues): Promise<void> {
    await this.entrance.sendCode(String(email));
  }

  protected async enter(code: string): Promise<void> {
    this.isIn.set(await this.entrance.enter(code));
  }

  protected async change({ password }: FormValues): Promise<void> {
    const isChanged = await this.changing.run(() =>
      this.security.changePassword(String(password)),
    );
    if (isChanged) await this.wayBack.follow(this.returnTo());
  }
}
