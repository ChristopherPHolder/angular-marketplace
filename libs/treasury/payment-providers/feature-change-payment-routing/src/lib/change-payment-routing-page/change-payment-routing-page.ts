import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentProvidersStore } from '@marketplace/treasury/payment-providers/data-access';
import { STEPS } from '../change-payment-routing-steps';

/** Say which provider handles which payments. */
@Component({
  selector: 'treasury-change-payment-routing-page',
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
  templateUrl: './change-payment-routing-page.html',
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
export class ChangePaymentRoutingPage {
  private readonly store = inject(PaymentProvidersStore);

  protected readonly kept = this.store.settings('change-payment-routing');

  protected readonly flow = injectFormFlow(
    'treasury/payment-providers/change-payment-routing',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Change payment routing',
      description: 'Say which provider handles which payments.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('change-payment-routing', this.flow.answers()),
    );
  }
}
