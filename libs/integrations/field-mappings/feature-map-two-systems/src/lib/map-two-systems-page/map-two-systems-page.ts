import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FieldMappingsStore } from '@marketplace/integrations/field-mappings/data-access';
import { STEPS } from '../map-two-systems-steps';

/** Point each of their fields at one of ours. */
@Component({
  selector: 'integrations-map-two-systems-page',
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
  templateUrl: './map-two-systems-page.html',
})
export class MapTwoSystemsPage {
  private readonly store = inject(FieldMappingsStore);

  protected readonly flow = injectFormFlow(
    'integrations/field-mappings/map-two-systems',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Map two systems',
      description: 'Point each of their fields at one of ours.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('map-two-systems', this.flow.answers()),
    );
  }
}
