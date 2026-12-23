import { Component, inject } from '@angular/core';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../set-rounding-rules-steps';

/** Decide how converted prices are rounded. */
@Component({
  selector: 'contract-pricing-set-rounding-rules-page',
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
  templateUrl: './set-rounding-rules-page.html',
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
export class SetRoundingRulesPage {
  private readonly store = inject(CurrenciesStore);

  protected readonly kept = this.store.settings('set-rounding-rules');

  protected readonly flow = injectFormFlow(
    'contract-pricing/currencies/set-rounding-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set rounding rules',
      description: 'Decide how converted prices are rounded.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-rounding-rules', this.flow.answers()),
    );
  }
}
