import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Accordion, AccordionItem } from '@marketplace/design-system/accordion';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { List, ListItem } from '@marketplace/design-system/list';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BOOKING_KIND } from '@marketplace/entities/booking/model';
import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';
import {
  OverviewStore,
  daysLeft,
  sortOffers,
} from '@marketplace/services/overview/data-access';
import { OfferLine } from '@marketplace/services/overview/ui';
import { RentalLine } from '../rental-line/rental-line';
import { SERVICE_STARTS } from '../service-starts';
import { VisitLine } from '../visit-line/visit-line';

/** Everything somebody asked for around what they buy, by what it needs from them. */
@Component({
  selector: 'services-my-services-page',
  imports: [
    Accordion,
    AccordionItem,
    Card,
    CardLink,
    Chip,
    ChipGroup,
    EmptyState,
    Icon,
    List,
    ListItem,
    LoadFailure,
    LoadingState,
    MarketLink,
    OfferLine,
    PageHeading,
    PageLayout,
    PageSection,
    RentalLine,
    Slot,
    TextPipe,
    VisitLine,
  ],
  templateUrl: './my-services-page.html',
  styleUrl: './my-services-page.scss',
})
export class MyServicesPage {
  private readonly store = inject(OverviewStore);
  private readonly modules = inject(Modules);
  private readonly now = new Date();
  protected readonly hasInspections = this.modules.isOn('services/inspections');

  protected readonly offers = this.store.offers();
  private readonly appointments = this.store.appointments();
  private readonly address = injectAddressValues(() => ({ kind: '' }));
  protected readonly kind = computed(() => this.address.values().kind);

  private readonly all = computed(() =>
    this.offers.hasValue() ? (this.offers.value()?.items ?? []) : [],
  );
  /** Only the kinds they have, each with how many. */
  protected readonly kinds = computed(() =>
    QUOTE_KIND_OPTIONS.map(({ value, label }) => ({
      value,
      label,
      count: this.all().filter(({ kind }) => kind === value).length,
    })).filter(({ count }) => count > 0),
  );
  protected readonly sorted = computed(() => {
    const kind = this.kind();
    const offers = this.all().filter((offer) => !kind || offer.kind === kind);
    return offers.length ? sortOffers(offers, this.now) : undefined;
  });
  private readonly borrowed = this.store.rentals();
  /** Things with a deposit are looked at when they go and when they come back. */
  protected readonly rentals = computed(() =>
    this.modules.isOn('services/rentals') && this.borrowed.hasValue()
      ? (this.borrowed.value()?.items ?? []).filter(
          ({ status, deposit }) => status === 'confirmed' && !!deposit,
        )
      : [],
  );
  private readonly visits = computed(() =>
    this.appointments.hasValue()
      ? (this.appointments.value()?.items ?? [])
      : [],
  );
  protected readonly planned = computed(() =>
    this.visits().filter(
      (one) => BOOKING_KIND.isOpen(one) && one.endsAt > this.now.toISOString(),
    ),
  );
  /** Visits that took place have a report. The last one comes first. */
  protected readonly reports = computed(() =>
    this.hasInspections
      ? this.visits()
          .filter(
            ({ status, endsAt }) =>
              ['confirmed', 'completed'].includes(status) &&
              endsAt <= this.now.toISOString(),
          )
          .toReversed()
      : [],
  );
  protected readonly starts = computed(() =>
    SERVICE_STARTS.filter(({ module }) => this.modules.isOn(module)),
  );

  constructor() {
    describePage(() => ({
      title: 'My services',
      description: 'What you asked for, what we offer, and what comes next.',
      isPrivate: true,
    }));
  }

  protected daysLeft(offer: Quote): number {
    return daysLeft(offer, this.now);
  }

  protected choose(kind: string): void {
    this.address.change({ kind: this.kind() === kind ? '' : kind });
  }
}
