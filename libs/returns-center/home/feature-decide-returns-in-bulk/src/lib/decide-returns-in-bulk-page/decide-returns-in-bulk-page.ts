import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/returns-center/home/data-access';
import { STEPS } from '../decide-returns-in-bulk-steps';

/** One answer for many alike. */
@Component({
  selector: 'returns-center-decide-returns-in-bulk-page',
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
  templateUrl: './decide-returns-in-bulk-page.html',
})
export class DecideReturnsInBulkPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'returns-center/home/decide-returns-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide returns in bulk',
      description: 'One answer for many alike.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'decide-returns-in-bulk',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
