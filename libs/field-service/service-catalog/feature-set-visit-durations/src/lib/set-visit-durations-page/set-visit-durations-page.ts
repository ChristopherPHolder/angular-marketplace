import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ServiceCatalogStore } from '@marketplace/field-service/service-catalog/data-access';
import { STEPS } from '../set-visit-durations-steps';

/** How long each kind of job needs. */
@Component({
  selector: 'field-service-set-visit-durations-page',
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
  templateUrl: './set-visit-durations-page.html',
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
export class SetVisitDurationsPage {
  private readonly store = inject(ServiceCatalogStore);

  protected readonly kept = this.store.settings('set-visit-durations');

  protected readonly flow = injectFormFlow(
    'field-service/service-catalog/set-visit-durations',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set visit durations',
      description: 'How long each kind of job needs.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-visit-durations', this.flow.answers()),
    );
  }
}
