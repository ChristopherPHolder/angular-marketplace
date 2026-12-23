import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RoutingRulesStore } from '@marketplace/rules-engine/routing-rules/data-access';
import { STEPS } from '../set-a-fallback-queue-steps';

/** Nothing should be left without a desk. */
@Component({
  selector: 'rules-engine-set-a-fallback-queue-page',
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
  templateUrl: './set-a-fallback-queue-page.html',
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
export class SetAFallbackQueuePage {
  private readonly store = inject(RoutingRulesStore);

  protected readonly kept = this.store.settings('set-a-fallback-queue');

  protected readonly flow = injectFormFlow(
    'rules-engine/routing-rules/set-a-fallback-queue',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set a fallback queue',
      description: 'Nothing should be left without a desk.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-a-fallback-queue', this.flow.answers()),
    );
  }
}
