import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CurrencyConversionStore } from '@marketplace/treasury/currency-conversion/data-access';
import { STEPS } from '../set-auto-conversion-steps';

/** Convert foreign income by itself. */
@Component({
  selector: 'treasury-set-auto-conversion-page',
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
  templateUrl: './set-auto-conversion-page.html',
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
export class SetAutoConversionPage {
  private readonly store = inject(CurrencyConversionStore);

  protected readonly kept = this.store.settings('set-auto-conversion');

  protected readonly flow = injectFormFlow(
    'treasury/currency-conversion/set-auto-conversion',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set auto conversion',
      description: 'Convert foreign income by itself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-auto-conversion', this.flow.answers()),
    );
  }
}
