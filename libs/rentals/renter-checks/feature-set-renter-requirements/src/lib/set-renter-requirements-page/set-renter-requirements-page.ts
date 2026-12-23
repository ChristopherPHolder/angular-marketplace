import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RenterChecksStore } from '@marketplace/rentals/renter-checks/data-access';
import { STEPS } from '../set-renter-requirements-steps';

/** Decide what somebody must show before they rent. */
@Component({
  selector: 'rentals-set-renter-requirements-page',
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
  templateUrl: './set-renter-requirements-page.html',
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
export class SetRenterRequirementsPage {
  private readonly store = inject(RenterChecksStore);

  protected readonly kept = this.store.settings('set-renter-requirements');

  protected readonly flow = injectFormFlow(
    'rentals/renter-checks/set-renter-requirements',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set renter requirements',
      description: 'Decide what somebody must show before they rent.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-renter-requirements', this.flow.answers()),
    );
  }
}
