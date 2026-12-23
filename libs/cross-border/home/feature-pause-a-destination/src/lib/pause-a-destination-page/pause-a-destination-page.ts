import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../pause-a-destination-steps';

/** When a border closes or a rule changes overnight. */
@Component({
  selector: 'cross-border-pause-a-destination-page',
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
  templateUrl: './pause-a-destination-page.html',
})
export class PauseADestinationPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'cross-border/home/pause-a-destination',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pause a destination',
      description: 'When a border closes or a rule changes overnight.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pause-a-destination', this.flow.answers()),
    );
  }
}
