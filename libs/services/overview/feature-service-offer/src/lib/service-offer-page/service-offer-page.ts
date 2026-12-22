import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import {
  AmountPipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { QUOTE_STATUSES, extraCost } from '@marketplace/entities/quote/model';
import {
  OverviewStore,
  daysLeft,
} from '@marketplace/services/overview/data-access';
import { OfferAnswer } from '../offer-answer/offer-answer';
import { OfferComparison } from '../offer-comparison/offer-comparison';
import { OfferPaper } from '../offer-paper/offer-paper';
import { pageAfterYes } from '../page-after-yes';

/** One offer: what it costs in the end, what is in it, and a yes or a no. */
@Component({
  selector: 'services-service-offer-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    DatePipe,
    Icon,
    ListingRow,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    OfferAnswer,
    OfferComparison,
    OfferPaper,
    PageHeading,
    PageLayout,
    PageSection,
    Slot,
    StatusWay,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './service-offer-page.html',
  styleUrl: './service-offer-page.scss',
})
export class ServiceOfferPage {
  private readonly store = inject(OverviewStore);
  private readonly modules = inject(Modules);
  private readonly now = new Date();

  protected readonly statuses = QUOTE_STATUSES;
  protected readonly way = ['requested', 'offered', 'accepted'];

  protected readonly found = this.store.offer(injectRouteId());
  protected readonly offer = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  private readonly same = this.store.sameFor(this.offer);
  protected readonly listing = this.store.listing(this.offer);

  /** This one and what others offer for the same, while there is a choice. */
  protected readonly choice = computed(() => {
    const offers = this.same.hasValue() ? (this.same.value()?.items ?? []) : [];
    const open = offers.filter(
      (one) => one.status === 'offered' && daysLeft(one, this.now) >= 0,
    );
    return this.canAnswer() && open.length > 1 ? open : [];
  });
  protected readonly daysLeft = computed(() => {
    const offer = this.offer();
    return offer ? daysLeft(offer, this.now) : 0;
  });
  protected readonly canAnswer = computed(
    () => this.offer()?.status === 'offered' && this.daysLeft() >= 0,
  );
  protected readonly extra = computed(() => {
    const offer = this.offer();
    return offer ? extraCost(offer) : undefined;
  });
  protected readonly next = computed(() => {
    const offer = this.offer();
    if (offer?.status !== 'accepted') return undefined;
    const page = pageAfterYes(offer);
    return page && this.modules.isOn(page.module) ? page : undefined;
  });

  constructor() {
    describePage(() => ({
      title: this.offer()?.title ?? 'Offer',
      description: 'What it costs, what is in it, and how long it holds.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    this.found.reload();
  }
}
