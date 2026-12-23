import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReferralProgramStore } from '@marketplace/rewards/referral-program/data-access';
import { STEPS } from '../set-referral-terms-steps';

/** Say what each side gets, and what has to happen first. */
@Component({
  selector: 'rewards-set-referral-terms-page',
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
  templateUrl: './set-referral-terms-page.html',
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
export class SetReferralTermsPage {
  private readonly store = inject(ReferralProgramStore);

  protected readonly kept = this.store.settings('set-referral-terms');

  protected readonly flow = injectFormFlow(
    'rewards/referral-program/set-referral-terms',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set referral terms',
      description: 'Say what each side gets, and what has to happen first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-referral-terms', this.flow.answers()),
    );
  }
}
