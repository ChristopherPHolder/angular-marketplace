import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LowImpactDeliveryStore } from '@marketplace/sustainability/low-impact-delivery/data-access';
import { STEPS } from '../reward-slower-delivery-steps';

/** Thank buyers who can wait. */
@Component({
  selector: 'sustainability-reward-slower-delivery-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './reward-slower-delivery-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class RewardSlowerDeliveryPage {
  private readonly store = inject(LowImpactDeliveryStore);

  protected readonly kept = this.store.settings('reward-slower-delivery');

  protected readonly flow = injectFormFlow(
    'sustainability/low-impact-delivery/reward-slower-delivery',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Reward slower delivery',
      description: 'Thank buyers who can wait.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('reward-slower-delivery', this.flow.answers()),
    );
  }
}
