import { Component, computed, inject, input } from '@angular/core';
import { Entrance, WayBack } from '@marketplace/account/access/data-access';
import {
  AccessCard,
  CodeStep,
  MAILBOX,
  NEW_PASSWORD,
} from '@marketplace/account/access/ui';
import { NewAccount } from '@marketplace/core/authentication/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Link } from '@marketplace/design-system/link';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'name',
      label: 'Full name',
      type: 'text',
      required: true,
      autocomplete: 'name',
    },
    MAILBOX,
    { ...NEW_PASSWORD, label: 'Password' },
    {
      name: 'agrees',
      label: 'I agree to the terms',
      type: 'yes-no',
      required: true,
    },
  ],
};

/**
 * One account for buying and selling. It opens with the code from the e-mail,
 * so nobody can take an address that isn't theirs, and nobody learns whether
 * somebody has one here already.
 */
@Component({
  selector: 'account-register-page',
  imports: [
    AccessCard,
    CodeStep,
    Link,
    MarketLink,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  providers: [Entrance],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  private readonly wayBack = inject(WayBack);
  protected readonly entrance = inject(Entrance);

  /** Where somebody was, from the address. */
  readonly returnTo = input<string>();
  protected readonly params = computed(() => {
    const returnTo = this.returnTo();
    return returnTo ? { returnTo } : {};
  });
  protected readonly schema = SCHEMA;

  constructor() {
    describePage(() => ({
      title: 'Create an account',
      description: 'One account for buying and selling.',
    }));
  }

  protected async send(answers: FormValues): Promise<void> {
    const { name, email, password } = answers as unknown as NewAccount;
    await this.entrance.register({ name, email, password });
  }

  protected async enter(code: string): Promise<void> {
    if (await this.entrance.enter(code)) {
      await this.wayBack.follow(this.returnTo());
    }
  }
}
