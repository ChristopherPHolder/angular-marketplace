import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EntitlementsStore } from '@marketplace/recurring/entitlements/data-access';
import { STEPS } from '../revoke-access-steps';

/** Remove a right that should not be there. */
@Component({
  selector: 'recurring-revoke-access-page',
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
  templateUrl: './revoke-access-page.html',
})
export class RevokeAccessPage {
  private readonly store = inject(EntitlementsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'recurring/entitlements/revoke-access',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Revoke access',
      description: 'Remove a right that should not be there.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('revoke-access', this.flow.answers(), this.userId()),
    );
  }
}
