import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SeasonsStore } from '@marketplace/venues/seasons/data-access';
import { STEPS } from '../set-up-a-season-ticket-steps';

/** Choose the evenings, and what somebody saves. */
@Component({
  selector: 'venues-set-up-a-season-ticket-page',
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
  templateUrl: './set-up-a-season-ticket-page.html',
})
export class SetUpASeasonTicketPage {
  private readonly store = inject(SeasonsStore);

  protected readonly flow = injectFormFlow(
    'venues/seasons/set-up-a-season-ticket',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a season ticket',
      description: 'Choose the evenings, and what somebody saves.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-up-a-season-ticket', this.flow.answers()),
    );
  }
}
