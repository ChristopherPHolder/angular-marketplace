import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InspectionStore } from '@marketplace/returns-center/inspection/data-access';
import { STEPS } from '../set-grading-criteria-steps';

/** Make two inspectors reach the same grade. */
@Component({
  selector: 'returns-center-set-grading-criteria-page',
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
  templateUrl: './set-grading-criteria-page.html',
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
export class SetGradingCriteriaPage {
  private readonly store = inject(InspectionStore);

  protected readonly kept = this.store.settings('set-grading-criteria');

  protected readonly flow = injectFormFlow(
    'returns-center/inspection/set-grading-criteria',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set grading criteria',
      description: 'Make two inspectors reach the same grade.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-grading-criteria', this.flow.answers()),
    );
  }
}
