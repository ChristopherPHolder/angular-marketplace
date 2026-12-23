import { Component, inject, input } from '@angular/core';
import { Entrance, WayBack } from '@marketplace/account/access/data-access';
import {
  AccessCard,
  CodeStep,
  MAILBOX_QUESTION,
} from '@marketplace/account/access/ui';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';

/** For people who would rather read their mail than remember a password. */
@Component({
  selector: 'account-sign-in-with-a-code-page',
  imports: [AccessCard, CodeStep, PageLayout, SchemaForm, Slot],
  providers: [Entrance],
  template: `<core-page-layout page="account/access/sign-in-with-a-code">
    <ng-template coreSlot="main">
      @if (entrance.asks(); as from) {
        <account-access-card
          heading="Enter your code"
          [problem]="entrance.problem()"
        >
          <account-code-step
            [from]="from"
            [email]="entrance.email()"
            [demoCode]="entrance.demoCode()"
            [busy]="entrance.isBusy()"
            (entered)="enter($event)"
            (again)="entrance.sendCode(entrance.email())"
          />
        </account-access-card>
      } @else {
        <account-access-card
          heading="Sign in with a code"
          intro="No password. We send you six digits."
          [problem]="entrance.problem()"
        >
          <core-schema-form
            [schema]="schema"
            submitLabel="Send me a code"
            busyLabel="Sending…"
            [busy]="entrance.isBusy()"
            (submitted)="ask($event)"
          />
        </account-access-card>
      }
    </ng-template>
  </core-page-layout>`,
})
export class SignInWithACodePage {
  private readonly wayBack = inject(WayBack);
  protected readonly entrance = inject(Entrance);

  /** Where somebody was, from the address. */
  readonly returnTo = input<string>();
  protected readonly schema = MAILBOX_QUESTION;

  constructor() {
    describePage(() => ({ title: 'Sign in with a code', isPrivate: true }));
  }

  protected async ask({ email }: FormValues): Promise<void> {
    await this.entrance.sendCode(String(email));
  }

  protected async enter(code: string): Promise<void> {
    if (await this.entrance.enter(code)) {
      await this.wayBack.follow(this.returnTo());
    }
  }
}
