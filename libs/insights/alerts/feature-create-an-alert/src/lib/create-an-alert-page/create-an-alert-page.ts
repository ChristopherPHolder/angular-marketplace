import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { AlertsStore } from '@marketplace/insights/alerts/data-access';
import { STEPS } from '../create-an-alert-steps';

/** Tell us which number matters, and when to speak up. */
@Component({
  selector: 'insights-create-an-alert-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './create-an-alert-page.html',
  styles: `
    core-form-flow,
    ds-skeleton-group {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class CreateAnAlertPage {
  private readonly store = inject(AlertsStore);

  protected readonly kept = this.store.settings('create-an-alert');

  protected readonly flow = injectFormFlow(
    'insights/alerts/create-an-alert',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Create an alert',
      description: 'Tell us which number matters, and when to speak up.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('create-an-alert', this.flow.answers()),
    );
  }
}
