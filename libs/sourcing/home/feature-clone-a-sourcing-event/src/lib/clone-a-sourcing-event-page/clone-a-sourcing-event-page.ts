import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/sourcing/home/data-access';
import { STEPS } from '../clone-a-sourcing-event-steps';

/** Reuse the questions and suppliers from an earlier round. */
@Component({
  selector: 'sourcing-clone-a-sourcing-event-page',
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
  templateUrl: './clone-a-sourcing-event-page.html',
})
export class CloneASourcingEventPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'sourcing/home/clone-a-sourcing-event',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Clone a sourcing event',
      description: 'Reuse the questions and suppliers from an earlier round.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('clone-a-sourcing-event', this.flow.answers()),
    );
  }
}
