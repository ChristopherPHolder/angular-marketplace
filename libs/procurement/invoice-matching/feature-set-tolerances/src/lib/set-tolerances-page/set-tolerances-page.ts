import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceMatchingStore } from '@marketplace/procurement/invoice-matching/data-access';
import { STEPS } from '../set-tolerances-steps';

/** How far an invoice may differ and still pass. */
@Component({
  selector: 'procurement-set-tolerances-page',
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
  templateUrl: './set-tolerances-page.html',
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
export class SetTolerancesPage {
  private readonly store = inject(InvoiceMatchingStore);

  protected readonly kept = this.store.settings('set-tolerances');

  protected readonly flow = injectFormFlow(
    'procurement/invoice-matching/set-tolerances',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set tolerances',
      description: 'How far an invoice may differ and still pass.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-tolerances', this.flow.answers()),
    );
  }
}
