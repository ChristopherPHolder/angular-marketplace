import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EdiStore } from '@marketplace/integrations/edi/data-access';
import { STEPS } from '../map-a-document-type-steps';

/** Tell us where each value sits in their format. */
@Component({
  selector: 'integrations-map-a-document-type-page',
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
  templateUrl: './map-a-document-type-page.html',
})
export class MapADocumentTypePage {
  private readonly store = inject(EdiStore);

  protected readonly flow = injectFormFlow(
    'integrations/edi/map-a-document-type',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Map a document type',
      description: 'Tell us where each value sits in their format.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('map-a-document-type', this.flow.answers()),
    );
  }
}
