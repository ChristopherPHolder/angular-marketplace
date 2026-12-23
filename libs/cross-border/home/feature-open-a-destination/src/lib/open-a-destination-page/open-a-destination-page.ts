import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../open-a-destination-steps';

/** Say which country next, and why. */
@Component({
  selector: 'cross-border-open-a-destination-page',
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
  templateUrl: './open-a-destination-page.html',
})
export class OpenADestinationPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'cross-border/home/open-a-destination',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Open a destination',
      description: 'Say which country next, and why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('open-a-destination', this.flow.answers()),
    );
  }
}
