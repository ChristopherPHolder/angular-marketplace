import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SingleSignOnStore } from '@marketplace/identity/single-sign-on/data-access';
import { STEPS } from '../add-an-identity-provider-steps';

/** Let a company use its own sign-in. */
@Component({
  selector: 'identity-add-an-identity-provider-page',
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
  templateUrl: './add-an-identity-provider-page.html',
})
export class AddAnIdentityProviderPage {
  private readonly store = inject(SingleSignOnStore);

  protected readonly flow = injectFormFlow(
    'identity/single-sign-on/add-an-identity-provider',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add an identity provider',
      description: 'Let a company use its own sign-in.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-an-identity-provider', this.flow.answers()),
    );
  }
}
