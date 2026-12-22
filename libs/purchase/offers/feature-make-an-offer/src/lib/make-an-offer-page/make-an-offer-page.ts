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
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { STEPS } from '../make-an-offer-steps';
import { offerDraftFrom } from '../offer-draft';

/** A fair offer gets an answer sooner. */
@Component({
  selector: 'purchase-make-an-offer-page',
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
  template: `<core-page-layout
    page="purchase/offers/make-an-offer"
    [context]="{ listingId: listingId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Make an offer"
        intro="A fair offer gets an answer sooner."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="Your offer is on its way. The seller has two days to answer."
          (again)="flow.startAgain()"
        >
          <a
            dsButton
            [coreMarketLink]="'purchase/offers/offer/' + createdId()"
            >{{ 'Have a look at it' | text }}</a
          >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Send the offer"
          (sent)="send()"
        />
      }
    </ng-template>
  </core-page-layout>`,
  styles: `
    core-form-flow {
      display: block;
      max-inline-size: 42rem;
    }
  `,
})
export class MakeAnOfferPage {
  private readonly store = inject(OffersStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/offers/make-an-offer',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Make an offer',
      description: 'A fair offer gets an answer sooner.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = offerDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.offer(draft);
      this.createdId.set(id);
    });
  }
}
