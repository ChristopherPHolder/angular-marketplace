import { Component, inject } from '@angular/core';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../set-a-matching-rule-steps';

/** Say how to answer a cheaper offer. */
@Component({
  selector: 'contract-pricing-set-a-matching-rule-page',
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
  templateUrl: './set-a-matching-rule-page.html',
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
export class SetAMatchingRulePage {
  private readonly store = inject(CompetitorWatchStore);

  protected readonly kept = this.store.settings('set-a-matching-rule');

  protected readonly flow = injectFormFlow(
    'contract-pricing/competitor-watch/set-a-matching-rule',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set a matching rule',
      description: 'Say how to answer a cheaper offer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-a-matching-rule', this.flow.answers()),
    );
  }
}
