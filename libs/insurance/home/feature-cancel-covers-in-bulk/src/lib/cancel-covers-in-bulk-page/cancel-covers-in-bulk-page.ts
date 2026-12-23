import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/insurance/home/data-access';
import { STEPS } from '../cancel-covers-in-bulk-steps';

/** For a recalled product or a partner who left. */
@Component({
  selector: 'insurance-cancel-covers-in-bulk-page',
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
  templateUrl: './cancel-covers-in-bulk-page.html',
})
export class CancelCoversInBulkPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'insurance/home/cancel-covers-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Cancel covers in bulk',
      description: 'For a recalled product or a partner who left.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('cancel-covers-in-bulk', this.flow.answers()),
    );
  }
}
