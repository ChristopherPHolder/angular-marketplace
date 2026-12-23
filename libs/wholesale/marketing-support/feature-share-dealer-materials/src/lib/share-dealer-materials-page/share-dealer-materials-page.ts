import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MarketingSupportStore } from '@marketplace/wholesale/marketing-support/data-access';
import { STEPS } from '../share-dealer-materials-steps';

/** Send out pictures and texts so every shop shows the same. */
@Component({
  selector: 'wholesale-share-dealer-materials-page',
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
  templateUrl: './share-dealer-materials-page.html',
})
export class ShareDealerMaterialsPage {
  private readonly store = inject(MarketingSupportStore);

  protected readonly flow = injectFormFlow(
    'wholesale/marketing-support/share-dealer-materials',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Share dealer materials',
      description: 'Send out pictures and texts so every shop shows the same.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('share-dealer-materials', this.flow.answers()),
    );
  }
}
