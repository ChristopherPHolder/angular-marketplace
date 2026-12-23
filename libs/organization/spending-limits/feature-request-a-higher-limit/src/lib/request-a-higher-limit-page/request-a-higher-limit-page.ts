import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';
import { STEPS } from '../request-a-higher-limit-steps';

/** Ask for more room, and say why. */
@Component({
  selector: 'organization-request-a-higher-limit-page',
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
  templateUrl: './request-a-higher-limit-page.html',
})
export class RequestAHigherLimitPage {
  private readonly store = inject(SpendingLimitsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/spending-limits/request-a-higher-limit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a higher limit',
      description: 'Ask for more room, and say why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'request-a-higher-limit',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
