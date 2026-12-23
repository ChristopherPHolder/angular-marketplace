import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';
import { STEPS } from '../tune-a-signal-steps';

/** Fewer false alarms, more real finds. */
@Component({
  selector: 'insurance-tune-a-signal-page',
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
  templateUrl: './tune-a-signal-page.html',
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
export class TuneASignalPage {
  private readonly store = inject(FraudScreeningStore);

  protected readonly kept = this.store.settings('tune-a-signal');

  protected readonly flow = injectFormFlow(
    'insurance/fraud-screening/tune-a-signal',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Tune a signal',
      description: 'Fewer false alarms, more real finds.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('tune-a-signal', this.flow.answers()),
    );
  }
}
