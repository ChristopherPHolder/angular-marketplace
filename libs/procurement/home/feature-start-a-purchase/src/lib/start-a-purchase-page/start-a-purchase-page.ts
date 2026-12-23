import { Component, inject, input, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import { requisitionDraftFrom } from '../requisition-draft';
import { STEPS } from '../start-a-purchase-steps';

/** Say what you need. The rules of your company decide who looks at it. */
@Component({
  selector: 'procurement-start-a-purchase-page',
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
  templateUrl: './start-a-purchase-page.html',
})
export class StartAPurchasePage {
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/home/start-a-purchase',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Start a purchase',
      description:
        'Say what you need. The rules of your company decide who looks at it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = requisitionDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
