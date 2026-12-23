import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MonitoringStore } from '@marketplace/integrations/monitoring/data-access';
import { STEPS } from '../create-an-alert-steps';

/** Hear of trouble before the customers do. */
@Component({
  selector: 'integrations-create-an-alert-page',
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
  templateUrl: './create-an-alert-page.html',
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
export class CreateAnAlertPage {
  private readonly store = inject(MonitoringStore);

  protected readonly kept = this.store.settings('create-an-alert');

  protected readonly flow = injectFormFlow(
    'integrations/monitoring/create-an-alert',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Create an alert',
      description: 'Hear of trouble before the customers do.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('create-an-alert', this.flow.answers()),
    );
  }
}
