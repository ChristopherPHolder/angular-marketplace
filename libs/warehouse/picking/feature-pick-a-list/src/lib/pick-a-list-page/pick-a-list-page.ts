import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PickingStore } from '@marketplace/warehouse/picking/data-access';
import { STEPS } from '../pick-a-list-steps';

/** Walk the places in order and tick what you take. */
@Component({
  selector: 'warehouse-pick-a-list-page',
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
  templateUrl: './pick-a-list-page.html',
})
export class PickAListPage {
  private readonly store = inject(PickingStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'warehouse/picking/pick-a-list',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pick a list',
      description: 'Walk the places in order and tick what you take.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pick-a-list', this.flow.answers(), this.orderId()),
    );
  }
}
