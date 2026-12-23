import { Component, inject, signal } from '@angular/core';
import {
  IdentityGate,
  explainAccess,
} from '@marketplace/account/access/data-access';
import { ConfirmFirst, NEW_PASSWORD } from '@marketplace/account/access/ui';
import { AccountSecurity } from '@marketplace/core/authentication/data-access';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';

const SCHEMA: FormSchema = { fields: [NEW_PASSWORD] };

/** Another password. It ends every other session, in case somebody knew the old one. */
@Component({
  selector: 'account-password-page',
  imports: [
    Alert,
    ConfirmFirst,
    FormSuccess,
    Link,
    MarketLink,
    PageHeading,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  providers: [IdentityGate],
  templateUrl: './password-page.html',
  styles: `
    core-schema-form {
      display: block;
      max-inline-size: 30rem;
    }
  `,
})
export class PasswordPage {
  private readonly security = inject(AccountSecurity);
  protected readonly gate = inject(IdentityGate);

  protected readonly schema = SCHEMA;
  protected readonly changing = new Attempt(explainAccess);
  protected readonly isChanged = signal(false);

  constructor() {
    describePage(() => ({ title: 'Password', isPrivate: true }));
  }

  protected async change({ password }: FormValues): Promise<void> {
    const isDone = await this.changing.run(() =>
      this.gate.through(() => this.security.changePassword(String(password))),
    );
    this.isChanged.set(isDone);
  }
}
