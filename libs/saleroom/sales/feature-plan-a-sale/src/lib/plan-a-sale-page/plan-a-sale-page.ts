import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';
import { auctionSaleDraftFrom } from '../auction-sale-draft';
import { STEPS } from '../plan-a-sale-steps';

/** A name, a date, and what buyers pay on top. */
@Component({
  selector: 'saleroom-plan-a-sale-page',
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
  templateUrl: './plan-a-sale-page.html',
})
export class PlanASalePage {
  private readonly store = inject(SalesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow('saleroom/sales/plan-a-sale', STEPS);
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a sale',
      description: 'A name, a date, and what buyers pay on top.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = auctionSaleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
