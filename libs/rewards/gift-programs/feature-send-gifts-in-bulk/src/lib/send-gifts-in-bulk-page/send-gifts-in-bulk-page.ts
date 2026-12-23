import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';
import { STEPS } from '../send-gifts-in-bulk-steps';

/** One list, many presents. */
@Component({
  selector: 'rewards-send-gifts-in-bulk-page',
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
  templateUrl: './send-gifts-in-bulk-page.html',
})
export class SendGiftsInBulkPage {
  private readonly store = inject(GiftProgramsStore);

  protected readonly flow = injectFormFlow(
    'rewards/gift-programs/send-gifts-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send gifts in bulk',
      description: 'One list, many presents.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-gifts-in-bulk', this.flow.answers()),
    );
  }
}
