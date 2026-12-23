import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import { STEPS } from '../map-catalog-columns-steps';

/** Tell us which column means what. */
@Component({
  selector: 'procurement-map-catalog-columns-page',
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
  templateUrl: './map-catalog-columns-page.html',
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
export class MapCatalogColumnsPage {
  private readonly store = inject(HostedCatalogsStore);

  protected readonly kept = this.store.settings('map-catalog-columns');

  protected readonly flow = injectFormFlow(
    'procurement/hosted-catalogs/map-catalog-columns',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Map catalog columns',
      description: 'Tell us which column means what.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('map-catalog-columns', this.flow.answers()),
    );
  }
}
