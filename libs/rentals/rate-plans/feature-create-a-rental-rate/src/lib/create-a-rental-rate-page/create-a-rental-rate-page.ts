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
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import { STEPS } from '../create-a-rental-rate-steps';
import { rateCardDraftFrom } from '../rate-card-draft';

/** Set the price for a day, and what longer costs less. */
@Component({
  selector: 'rentals-create-a-rental-rate-page',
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
  templateUrl: './create-a-rental-rate-page.html',
})
export class CreateARentalRatePage {
  private readonly store = inject(RatePlansStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'rentals/rate-plans/create-a-rental-rate',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Create a rental rate',
      description: 'Set the price for a day, and what longer costs less.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = rateCardDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
