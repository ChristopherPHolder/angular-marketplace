import { Component, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../map-feed-fields-steps';

/** Match the feed's names to product fields. */
@Component({
  selector: 'catalog-ops-map-feed-fields-page',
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
  templateUrl: './map-feed-fields-page.html',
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
export class MapFeedFieldsPage {
  private readonly store = inject(FeedsStore);

  protected readonly kept = this.store.settings('map-feed-fields');

  protected readonly flow = injectFormFlow(
    'catalog-ops/feeds/map-feed-fields',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Map feed fields',
      description: 'Match the feed’s names to product fields.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('map-feed-fields', this.flow.answers()),
    );
  }
}
