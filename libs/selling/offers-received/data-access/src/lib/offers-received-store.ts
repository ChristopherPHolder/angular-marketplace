import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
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
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<OfferStatus>[] = [
  { value: 'accepted', label: 'Accept' },
  { value: 'countered', label: 'Ask for more' },
  { value: 'declined', label: 'Decline', isFinal: true },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** What buyers would pay. */
@Service()
export class OffersReceivedStore {
  private readonly offersLoader = inject(OfferLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(OfferRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly inventory = inject(InventoryStore);
  private readonly version = signal(0);

  /** Offers, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Offer> | undefined> {
    const found = this.offersLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('offer.received')();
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
  steps(offer: Offer): readonly NextStep<OfferStatus>[] {
    const next = nextOfferStatuses(offer);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(offer: Offer, status: OfferStatus): Promise<Offer> {
    const moved = await this.repository.change(offer.id, { status });
    if (status === 'accepted') {
      this.notifications.push({
        topic: 'offer.accepted',
        text: 'You accepted the offer for {what}. The buyer has two days to pay.',
        values: { what: moved.listingName },
        tone: 'success',
      });
    }
    this.refresh();
    return moved;
  }

  async offer(draft: OfferDraft): Promise<Offer> {
    const offer = await this.repository.create(draft);
    this.refresh();
    return offer;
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `answer-an-offer`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `selling/offers-received/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
