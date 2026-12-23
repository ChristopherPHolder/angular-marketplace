import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import { STEPS } from '../hand-over-my-tasks-steps';

/** Going away? Somebody else takes over until you are back. */
@Component({
  selector: 'procurement-hand-over-my-tasks-page',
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
  templateUrl: './hand-over-my-tasks-page.html',
})
export class HandOverMyTasksPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/home/hand-over-my-tasks',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over my tasks',
      description: 'Going away? Somebody else takes over until you are back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'hand-over-my-tasks',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
