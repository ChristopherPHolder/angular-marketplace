import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';
import { STEPS } from '../receive-a-return-steps';

/** Scan it, look once, move on. */
@Component({
  selector: 'returns-center-receive-a-return-page',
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
  templateUrl: './receive-a-return-page.html',
})
export class ReceiveAReturnPage {
  private readonly store = inject(ReceivingStore);

  protected readonly flow = injectFormFlow(
    'returns-center/receiving/receive-a-return',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Receive a return',
      description: 'Scan it, look once, move on.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('receive-a-return', this.flow.answers()),
    );
  }
}
