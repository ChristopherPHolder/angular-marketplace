import { Component, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { IntakeStore } from '@marketplace/repairs/intake/data-access';
import { repairDraftFrom } from '../repair-draft';
import { STEPS } from '../take-in-an-item-steps';

/** What is wrong, and when did you promise it? */
@Component({
  selector: 'repairs-take-in-an-item-page',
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
  templateUrl: './take-in-an-item-page.html',
})
export class TakeInAnItemPage {
  private readonly store = inject(IntakeStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'repairs/intake/take-in-an-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Take in an item',
      description: 'What is wrong, and when did you promise it?',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = repairDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
      currency: this.market.configuration().currency,
    });
    return this.flow.send(() => this.store.add(draft));
  }
}
