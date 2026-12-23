import { Component, computed, inject, input } from '@angular/core';
import {
  WayBack,
  explainAccess,
} from '@marketplace/account/access/data-access';
import { AccessCard } from '@marketplace/account/access/ui';
import { Authentication } from '@marketplace/core/authentication/data-access';
import { Attempt } from '@marketplace/core/errors/util';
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
      name: 'password',
      label: 'Password',
      type: 'password',
      required: true,
      autocomplete: 'current-password',
    },
  ],
};

/** "Is it still you?", before something sensitive. It holds for ten minutes. */
@Component({
  selector: 'account-confirm-identity-page',
  imports: [
    AccessCard,
    Link,
    MarketLink,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  template: `<core-page-layout page="account/access/confirm-identity">
    <ng-template coreSlot="main">
      <account-access-card
        heading="Is it still you?"
        intro="Somebody else could be at your device. Enter your password before you change something important."
        [problem]="confirming.problem()"
      >
        <core-schema-form
          [schema]="schema"
          submitLabel="It’s me"
          busyLabel="Checking…"
          [busy]="confirming.isBusy()"
          (submitted)="confirm($event)"
        />
        <a
          slot="others"
          dsLink
          coreMarketLink="account/access/reset-password"
          [marketLinkParams]="params()"
          >{{ 'I forgot my password' | text }}</a
        >
      </account-access-card>
    </ng-template>
  </core-page-layout>`,
})
export class ConfirmIdentityPage {
  private readonly wayBack = inject(WayBack);
  private readonly authentication = inject(Authentication);

  /** What somebody was about to do, from the address. */
  readonly returnTo = input<string>();
  protected readonly params = computed(() => {
    const returnTo = this.returnTo();
    return returnTo ? { returnTo } : {};
  });
  protected readonly confirming = new Attempt(explainAccess);
  protected readonly schema = SCHEMA;

  constructor() {
    describePage(() => ({ title: 'Is it still you?', isPrivate: true }));
  }

  protected async confirm({ password }: FormValues): Promise<void> {
    const isConfirmed = await this.confirming.run(() =>
      this.authentication.confirmIdentity(String(password)),
    );
    if (isConfirmed) await this.wayBack.follow(this.returnTo());
  }
}
