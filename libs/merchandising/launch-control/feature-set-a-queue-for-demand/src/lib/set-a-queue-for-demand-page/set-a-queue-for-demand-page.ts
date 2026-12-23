import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LaunchControlStore } from '@marketplace/merchandising/launch-control/data-access';
import { STEPS } from '../set-a-queue-for-demand-steps';

/** Let shoppers in step by step when many arrive at once. */
@Component({
  selector: 'merchandising-set-a-queue-for-demand-page',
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
  templateUrl: './set-a-queue-for-demand-page.html',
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
export class SetAQueueForDemandPage {
  private readonly store = inject(LaunchControlStore);

  protected readonly kept = this.store.settings('set-a-queue-for-demand');

  protected readonly flow = injectFormFlow(
    'merchandising/launch-control/set-a-queue-for-demand',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set a queue for demand',
      description: 'Let shoppers in step by step when many arrive at once.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-a-queue-for-demand', this.flow.answers()),
    );
  }
}
