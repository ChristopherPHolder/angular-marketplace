import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';
import { STEPS } from '../move-a-promise-date-steps';

/** Better to say it early than to miss it. */
@Component({
  selector: 'fulfilment-move-a-promise-date-page',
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
  templateUrl: './move-a-promise-date-page.html',
})
export class MoveAPromiseDatePage {
  private readonly store = inject(BackordersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/backorders/move-a-promise-date',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move a promise date',
      description: 'Better to say it early than to miss it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'move-a-promise-date',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
