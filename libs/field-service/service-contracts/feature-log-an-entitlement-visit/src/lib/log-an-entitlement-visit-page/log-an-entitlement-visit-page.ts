import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ServiceContractsStore } from '@marketplace/field-service/service-contracts/data-access';
import { STEPS } from '../log-an-entitlement-visit-steps';

/** Count a visit the contract covers. */
@Component({
  selector: 'field-service-log-an-entitlement-visit-page',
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
  templateUrl: './log-an-entitlement-visit-page.html',
})
export class LogAnEntitlementVisitPage {
  private readonly store = inject(ServiceContractsStore);

  protected readonly flow = injectFormFlow(
    'field-service/service-contracts/log-an-entitlement-visit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Log an entitlement visit',
      description: 'Count a visit the contract covers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('log-an-entitlement-visit', this.flow.answers()),
    );
  }
}
