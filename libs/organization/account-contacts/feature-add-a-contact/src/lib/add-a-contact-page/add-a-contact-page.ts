import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import { STEPS } from '../add-a-contact-steps';

/** Tell us whom to reach for what. */
@Component({
  selector: 'organization-add-a-contact-page',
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
  templateUrl: './add-a-contact-page.html',
})
export class AddAContactPage {
  private readonly store = inject(AccountContactsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/account-contacts/add-a-contact',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a contact',
      description: 'Tell us whom to reach for what.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-contact', this.flow.answers(), this.userId()),
    );
  }
}
