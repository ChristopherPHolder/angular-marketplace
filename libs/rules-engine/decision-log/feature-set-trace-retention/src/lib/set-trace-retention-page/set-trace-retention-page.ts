import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DecisionLogStore } from '@marketplace/rules-engine/decision-log/data-access';
import { STEPS } from '../set-trace-retention-steps';

/** Keep records long enough to explain, and no longer. */
@Component({
  selector: 'rules-engine-set-trace-retention-page',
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
  templateUrl: './set-trace-retention-page.html',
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
export class SetTraceRetentionPage {
  private readonly store = inject(DecisionLogStore);

  protected readonly kept = this.store.settings('set-trace-retention');

  protected readonly flow = injectFormFlow(
    'rules-engine/decision-log/set-trace-retention',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set trace retention',
      description: 'Keep records long enough to explain, and no longer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-trace-retention', this.flow.answers()),
    );
  }
}
