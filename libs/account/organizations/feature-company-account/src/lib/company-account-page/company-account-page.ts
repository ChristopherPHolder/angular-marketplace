import { Component, inject, input } from '@angular/core';
import { OrganizationsStore } from '@marketplace/account/organizations/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../company-account-steps';

/** One account for the whole company, with one invoice. */
@Component({
  selector: 'account-company-account-page',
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
  templateUrl: './company-account-page.html',
})
export class CompanyAccountPage {
  private readonly store = inject(OrganizationsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'account/organizations/company-account',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Company account',
      description: 'One account for the whole company, with one invoice.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('company-account', this.flow.answers(), this.orderId()),
    );
  }
}
