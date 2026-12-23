import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import { STEPS } from '../message-an-account-team-steps';

/** Ask the people who know your account. */
@Component({
  selector: 'organization-message-an-account-team-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './message-an-account-team-page.html',
})
export class MessageAnAccountTeamPage {
  private readonly store = inject(AccountContactsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/account-contacts/message-an-account-team',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Message an account team',
      description: 'Ask the people who know your account.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'message-an-account-team',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
