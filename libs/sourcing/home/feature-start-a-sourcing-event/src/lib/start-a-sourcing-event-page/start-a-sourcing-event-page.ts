import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/sourcing/home/data-access';
import { STEPS } from '../start-a-sourcing-event-steps';

/** Set up a round in which suppliers answer the same question. */
@Component({
  selector: 'sourcing-start-a-sourcing-event-page',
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
  templateUrl: './start-a-sourcing-event-page.html',
})
export class StartASourcingEventPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'sourcing/home/start-a-sourcing-event',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Start a sourcing event',
      description:
        'Set up a round in which suppliers answer the same question.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('start-a-sourcing-event', this.flow.answers()),
    );
  }
}
