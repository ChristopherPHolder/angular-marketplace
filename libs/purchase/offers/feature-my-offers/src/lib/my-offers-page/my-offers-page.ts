import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MovingList } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  OFFER_KIND,
  Offer,
  OfferStatus,
} from '@marketplace/entities/offer/model';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { OfferAnswer } from '@marketplace/purchase/offers/ui';
import { MyOffers, myOffers } from '@marketplace/purchase/offers/util';
import { ThingRow } from '@marketplace/purchase/parts/ui';

interface Group {
  readonly name: keyof MyOffers;
  readonly heading: string;
  readonly look: 'good' | 'urgent' | 'plain' | 'over';
}

/** What waits for this person comes first. */
const GROUPS: readonly Group[] = [
  { name: 'answered', heading: 'Your turn', look: 'urgent' },
  { name: 'agreed', heading: 'Agreed, and yours once you pay', look: 'good' },
  { name: 'waiting', heading: 'With the seller', look: 'plain' },
  { name: 'over', heading: 'Over', look: 'over' },
];

/** Every offer somebody made. It follows what sellers answer while it is open. */
@Component({
  selector: 'purchase-my-offers-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    EmptyState,
    ErrorMessage,
    KindLabel,
    LoadingState,
    MarketLink,
    MoneyPipe,
    MovingList,
    OfferAnswer,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    ThingRow,
  ],
  templateUrl: './my-offers-page.html',
  styleUrl: './my-offers-page.scss',
})
export class MyOffersPage {
  protected readonly offerKind = OFFER_KIND;
  protected readonly groups = GROUPS;
  private readonly store = inject(OffersStore);

  protected readonly offers = this.store.list(() => ({
    sort: '-madeAt',
    pageSize: 100,
  }));
  private readonly listings = this.store.listings(() =>
    this.offers.hasValue()
      ? [
          ...new Set(
            this.offers.value().items.map(({ listingId }) => listingId),
          ),
        ]
      : undefined,
  );
  /** Without the pictures, the rest still helps. */
  protected readonly mine = computed(() =>
    this.offers.hasValue()
      ? myOffers(
          this.offers.value().items,
          this.listings.hasValue() ? this.listings.value() : [],
        )
      : undefined,
  );
  protected readonly isEmpty = computed(() => {
    const mine = this.mine();
    return mine && GROUPS.every(({ name }) => !mine[name].length);
  });
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({ title: 'My offers', isPrivate: true }));
  }

  protected answer(offer: Offer, status: OfferStatus): Promise<boolean> {
    return this.work.run(() => this.store.move(offer, status));
  }
}
