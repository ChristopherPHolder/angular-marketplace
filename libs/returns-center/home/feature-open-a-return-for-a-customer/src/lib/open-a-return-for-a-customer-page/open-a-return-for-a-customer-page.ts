import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/returns-center/home/data-access';
import { STEPS } from '../open-a-return-for-a-customer-steps';

/** For somebody who called instead of clicking. */
@Component({
  selector: 'returns-center-open-a-return-for-a-customer-page',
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
  templateUrl: './open-a-return-for-a-customer-page.html',
})
export class OpenAReturnForACustomerPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'returns-center/home/open-a-return-for-a-customer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Open a return for a customer',
      description: 'For somebody who called instead of clicking.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'open-a-return-for-a-customer',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
