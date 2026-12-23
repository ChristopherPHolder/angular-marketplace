import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockOrdersStore } from '@marketplace/wholesale/stock-orders/data-access';
import { STEPS } from '../set-auto-replenishment-steps';

/** Decide once, and the shelves fill themselves. */
@Component({
  selector: 'wholesale-set-auto-replenishment-page',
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
  templateUrl: './set-auto-replenishment-page.html',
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
export class SetAutoReplenishmentPage {
  private readonly store = inject(StockOrdersStore);

  protected readonly kept = this.store.settings('set-auto-replenishment');

  protected readonly flow = injectFormFlow(
    'wholesale/stock-orders/set-auto-replenishment',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set auto replenishment',
      description: 'Decide once, and the shelves fill themselves.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-auto-replenishment', this.flow.answers()),
    );
  }
}
