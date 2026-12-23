import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';
import { STEPS } from '../set-return-limits-steps';

/** Slow down abuse without punishing honest buyers. */
@Component({
  selector: 'returns-center-set-return-limits-page',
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
  templateUrl: './set-return-limits-page.html',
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
export class SetReturnLimitsPage {
  private readonly store = inject(AbuseScreeningStore);

  protected readonly kept = this.store.settings('set-return-limits');

  protected readonly flow = injectFormFlow(
    'returns-center/abuse-screening/set-return-limits',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set return limits',
      description: 'Slow down abuse without punishing honest buyers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-return-limits', this.flow.answers()),
    );
  }
}
