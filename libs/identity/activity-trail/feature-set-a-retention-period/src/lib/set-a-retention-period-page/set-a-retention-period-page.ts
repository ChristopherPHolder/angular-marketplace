import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ActivityTrailStore } from '@marketplace/identity/activity-trail/data-access';
import { STEPS } from '../set-a-retention-period-steps';

/** Long enough to investigate, short enough to respect people. */
@Component({
  selector: 'identity-set-a-retention-period-page',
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
  templateUrl: './set-a-retention-period-page.html',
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
export class SetARetentionPeriodPage {
  private readonly store = inject(ActivityTrailStore);

  protected readonly kept = this.store.settings('set-a-retention-period');

  protected readonly flow = injectFormFlow(
    'identity/activity-trail/set-a-retention-period',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set a retention period',
      description:
        'Long enough to investigate, short enough to respect people.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-a-retention-period', this.flow.answers()),
    );
  }
}
