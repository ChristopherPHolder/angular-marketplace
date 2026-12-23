import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/quoting/home/data-access';
import { STEPS } from '../start-a-quote-steps';

/** Begin an offer for a customer. */
@Component({
  selector: 'quoting-start-a-quote-page',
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
  templateUrl: './start-a-quote-page.html',
})
export class StartAQuotePage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow('quoting/home/start-a-quote', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Start a quote',
      description: 'Begin an offer for a customer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('start-a-quote', this.flow.answers()),
    );
  }
}
