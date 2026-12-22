import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { STEPS } from '../add-a-payment-method-steps';

/** We never see the full number. Our payment partner keeps it. */
@Component({
  selector: 'purchase-add-a-payment-method-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './add-a-payment-method-page.html',
  styles: `
    core-form-flow,
    ds-skeleton-group {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class AddAPaymentMethodPage {
  private readonly store = inject(PaymentsStore);

  protected readonly kept = this.store.settings('add-a-payment-method');

  protected readonly flow = injectFormFlow(
    'purchase/payments/add-a-payment-method',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Add a payment method',
      description:
        'We never see the full number. Our payment partner keeps it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('add-a-payment-method', this.flow.answers()),
    );
  }
}
