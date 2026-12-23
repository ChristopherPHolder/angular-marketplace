import { Component, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/rentals/home/data-access';
import { rentalDraftFrom } from '../rental-draft';
import { STEPS } from '../start-a-rental-steps';

/** Say who takes what, and until when. */
@Component({
  selector: 'rentals-start-a-rental-page',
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
  templateUrl: './start-a-rental-page.html',
})
export class StartARentalPage {
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'rentals/home/start-a-rental',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Start a rental',
      description: 'Say who takes what, and until when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = rentalDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
