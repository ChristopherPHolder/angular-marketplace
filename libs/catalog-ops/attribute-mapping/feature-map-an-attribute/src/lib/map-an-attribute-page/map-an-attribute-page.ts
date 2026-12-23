import { Component, inject } from '@angular/core';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../map-an-attribute-steps';

/** Teach us what a supplier's word means. */
@Component({
  selector: 'catalog-ops-map-an-attribute-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './map-an-attribute-page.html',
})
export class MapAnAttributePage {
  private readonly store = inject(AttributeMappingStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/attribute-mapping/map-an-attribute',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Map an attribute',
      description: 'Teach us what a supplier’s word means.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('map-an-attribute', this.flow.answers()),
    );
  }
}
