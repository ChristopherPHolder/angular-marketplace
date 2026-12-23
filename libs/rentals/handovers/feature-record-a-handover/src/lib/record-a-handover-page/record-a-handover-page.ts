import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HandoversStore } from '@marketplace/rentals/handovers/data-access';
import { STEPS } from '../record-a-handover-steps';

/** Note the condition while the renter stands next to you. */
@Component({
  selector: 'rentals-record-a-handover-page',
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
  templateUrl: './record-a-handover-page.html',
})
export class RecordAHandoverPage {
  private readonly store = inject(HandoversStore);

  protected readonly flow = injectFormFlow(
    'rentals/handovers/record-a-handover',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a handover',
      description: 'Note the condition while the renter stands next to you.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-handover', this.flow.answers()),
    );
  }
}
