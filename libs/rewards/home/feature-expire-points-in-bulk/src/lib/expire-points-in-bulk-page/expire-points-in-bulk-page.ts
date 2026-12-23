import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/rewards/home/data-access';
import { STEPS } from '../expire-points-in-bulk-steps';

/** Clear old points, with warning given first. */
@Component({
  selector: 'rewards-expire-points-in-bulk-page',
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
  templateUrl: './expire-points-in-bulk-page.html',
})
export class ExpirePointsInBulkPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/home/expire-points-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Expire points in bulk',
      description: 'Clear old points, with warning given first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'expire-points-in-bulk',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
