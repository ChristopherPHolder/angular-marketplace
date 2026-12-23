import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RefundDecisionsStore } from '@marketplace/returns-center/refund-decisions/data-access';
import { STEPS } from '../set-automatic-refunds-steps';

/** Spare people the wait where checking costs more. */
@Component({
  selector: 'returns-center-set-automatic-refunds-page',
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
  templateUrl: './set-automatic-refunds-page.html',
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
export class SetAutomaticRefundsPage {
  private readonly store = inject(RefundDecisionsStore);

  protected readonly kept = this.store.settings('set-automatic-refunds');

  protected readonly flow = injectFormFlow(
    'returns-center/refund-decisions/set-automatic-refunds',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set automatic refunds',
      description: 'Spare people the wait where checking costs more.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-automatic-refunds', this.flow.answers()),
    );
  }
}
