import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NegotiationsStore } from '@marketplace/quoting/negotiations/data-access';
import { STEPS } from '../set-walk-away-terms-steps';

/** Know before the call where you will stop. */
@Component({
  selector: 'quoting-set-walk-away-terms-page',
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
  templateUrl: './set-walk-away-terms-page.html',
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
export class SetWalkAwayTermsPage {
  private readonly store = inject(NegotiationsStore);

  protected readonly kept = this.store.settings('set-walk-away-terms');

  protected readonly flow = injectFormFlow(
    'quoting/negotiations/set-walk-away-terms',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set walk-away terms',
      description: 'Know before the call where you will stop.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-walk-away-terms', this.flow.answers()),
    );
  }
}
