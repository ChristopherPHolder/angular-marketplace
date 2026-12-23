import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EntitlementsStore } from '@marketplace/recurring/entitlements/data-access';
import { STEPS } from '../grant-an-entitlement-steps';

/** Give a person a right outside their plan. */
@Component({
  selector: 'recurring-grant-an-entitlement-page',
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
  templateUrl: './grant-an-entitlement-page.html',
})
export class GrantAnEntitlementPage {
  private readonly store = inject(EntitlementsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'recurring/entitlements/grant-an-entitlement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant an entitlement',
      description: 'Give a person a right outside their plan.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'grant-an-entitlement',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
