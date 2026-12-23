import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';
import { STEPS } from '../change-renewal-terms-steps';

/** Decide how early we ask and how much prices may move. */
@Component({
  selector: 'insurance-change-renewal-terms-page',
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
  templateUrl: './change-renewal-terms-page.html',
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
export class ChangeRenewalTermsPage {
  private readonly store = inject(RenewalsDeskStore);

  protected readonly kept = this.store.settings('change-renewal-terms');

  protected readonly flow = injectFormFlow(
    'insurance/renewals-desk/change-renewal-terms',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Change renewal terms',
      description: 'Decide how early we ask and how much prices may move.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('change-renewal-terms', this.flow.answers()),
    );
  }
}
