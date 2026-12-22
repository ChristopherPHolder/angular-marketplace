import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import {
  Offer,
  OfferDraft,
  OfferStatus,
  nextOfferStatuses,
} from '@marketplace/entities/offer/model';

/** What can be done here. Others may do more elsewhere. */
const ALLOWED: readonly OfferStatus[] = [
  'countered',
  'accepted',
  'declined',
  'withdrawn',
];

/** Agreeing on a price. */
@Service()
export class OffersStore {
  private readonly offersLoader = inject(OfferLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(OfferRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Offers, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Offer> | undefined> {
    return this.offersLoader.list(() => {
      this.version();
      this.notifications.about('offer.accepted')();
      const asked = request();
      return asked && { ...asked };
    });
  }

  one(id: () => string | undefined): ResourceRef<Offer | undefined> {
    return this.offersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(offer: Offer): readonly OfferStatus[] {
    return nextOfferStatuses(offer).filter((status) =>
      ALLOWED.includes(status),
    );
  }

  async move(offer: Offer, status: OfferStatus): Promise<Offer> {
    const moved = await this.repository.change(offer.id, { status });
    this.refresh();
    return moved;
  }

  async offer(draft: OfferDraft): Promise<Offer> {
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'offer.received',
      text: 'New offer for {what}',
      values: { what: created.listingName },
    });
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<OfferDraft>): Promise<Offer> {
    const offer = await this.repository.change(id, changes);
    this.refresh();
    return offer;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
