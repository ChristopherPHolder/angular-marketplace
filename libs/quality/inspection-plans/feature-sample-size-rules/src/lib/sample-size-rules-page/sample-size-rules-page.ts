import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import { STEPS } from '../sample-size-rules-steps';

/** How many pieces to check from a delivery. */
@Component({
  selector: 'quality-sample-size-rules-page',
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
  templateUrl: './sample-size-rules-page.html',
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
export class SampleSizeRulesPage {
  private readonly store = inject(InspectionPlansStore);

  protected readonly kept = this.store.settings('sample-size-rules');

  protected readonly flow = injectFormFlow(
    'quality/inspection-plans/sample-size-rules',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Sample size rules',
      description: 'How many pieces to check from a delivery.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('sample-size-rules', this.flow.answers()),
    );
  }
}
