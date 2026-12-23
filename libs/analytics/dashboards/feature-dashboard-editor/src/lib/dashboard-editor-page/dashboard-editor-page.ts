import { Component, inject } from '@angular/core';
import { DashboardsStore } from '@marketplace/analytics/dashboards/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../dashboard-editor-steps';

/** Up to twelve numbers. Fewer are read more often. */
@Component({
  selector: 'analytics-dashboard-editor-page',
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
  templateUrl: './dashboard-editor-page.html',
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
export class DashboardEditorPage {
  private readonly store = inject(DashboardsStore);

  protected readonly kept = this.store.settings('dashboard-editor');

  protected readonly flow = injectFormFlow(
    'analytics/dashboards/dashboard-editor',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Dashboard editor',
      description: 'Up to twelve numbers. Fewer are read more often.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('dashboard-editor', this.flow.answers()),
    );
  }
}
