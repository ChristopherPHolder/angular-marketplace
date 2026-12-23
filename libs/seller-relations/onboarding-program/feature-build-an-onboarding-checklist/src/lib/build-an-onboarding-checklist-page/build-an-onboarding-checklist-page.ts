import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';
import { STEPS } from '../build-an-onboarding-checklist-steps';

/** Decide what has to happen before the first sale. */
@Component({
  selector: 'seller-relations-build-an-onboarding-checklist-page',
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
  templateUrl: './build-an-onboarding-checklist-page.html',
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
export class BuildAnOnboardingChecklistPage {
  private readonly store = inject(OnboardingProgramStore);

  protected readonly kept = this.store.settings(
    'build-an-onboarding-checklist',
  );

  protected readonly flow = injectFormFlow(
    'seller-relations/onboarding-program/build-an-onboarding-checklist',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Build an onboarding checklist',
      description: 'Decide what has to happen before the first sale.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('build-an-onboarding-checklist', this.flow.answers()),
    );
  }
}
