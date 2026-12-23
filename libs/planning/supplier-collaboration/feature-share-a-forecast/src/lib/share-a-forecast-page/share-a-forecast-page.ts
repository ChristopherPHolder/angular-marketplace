import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierCollaborationStore } from '@marketplace/planning/supplier-collaboration/data-access';
import { STEPS } from '../share-a-forecast-steps';

/** Give a supplier a look ahead. */
@Component({
  selector: 'planning-share-a-forecast-page',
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
  templateUrl: './share-a-forecast-page.html',
})
export class ShareAForecastPage {
  private readonly store = inject(SupplierCollaborationStore);

  protected readonly flow = injectFormFlow(
    'planning/supplier-collaboration/share-a-forecast',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Share a forecast',
      description: 'Give a supplier a look ahead.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('share-a-forecast', this.flow.answers()),
    );
  }
}
