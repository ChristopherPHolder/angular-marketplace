import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlansStore } from '@marketplace/selling/plans/data-access';
import { STEPS } from '../change-plan-steps';

/** You can go back at any time. */
@Component({
  selector: 'selling-change-plan-page',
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
  templateUrl: './change-plan-page.html',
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
export class ChangePlanPage {
  private readonly store = inject(PlansStore);

  protected readonly kept = this.store.settings('change-plan');

  protected readonly flow = injectFormFlow('selling/plans/change-plan', STEPS, {
    start: () => (this.kept.hasValue() ? this.kept.value() : {}),
  });

  constructor() {
    describePage(() => ({
      title: 'Change plan',
      description: 'You can go back at any time.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('change-plan', this.flow.answers()),
    );
  }
}
