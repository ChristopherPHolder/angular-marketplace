import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PunchoutStore } from '@marketplace/procurement/punchout/data-access';
import { STEPS } from '../map-buyer-fields-steps';

/** Match the names your system uses to ours. */
@Component({
  selector: 'procurement-map-buyer-fields-page',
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
  templateUrl: './map-buyer-fields-page.html',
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
export class MapBuyerFieldsPage {
  private readonly store = inject(PunchoutStore);

  protected readonly kept = this.store.settings('map-buyer-fields');

  protected readonly flow = injectFormFlow(
    'procurement/punchout/map-buyer-fields',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Map buyer fields',
      description: 'Match the names your system uses to ours.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('map-buyer-fields', this.flow.answers()),
    );
  }
}
