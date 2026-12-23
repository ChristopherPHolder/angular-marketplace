import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NodesStore } from '@marketplace/fulfilment/nodes/data-access';
import { STEPS } from '../pause-a-location-steps';

/** For a stocktake, a broken door or a storm. */
@Component({
  selector: 'fulfilment-pause-a-location-page',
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
  templateUrl: './pause-a-location-page.html',
})
export class PauseALocationPage {
  private readonly store = inject(NodesStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/nodes/pause-a-location',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pause a location',
      description: 'For a stocktake, a broken door or a storm.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pause-a-location', this.flow.answers()),
    );
  }
}
