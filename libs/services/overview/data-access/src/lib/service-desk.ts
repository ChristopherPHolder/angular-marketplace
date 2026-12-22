import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';
import { Quote, QuoteKind } from '@marketplace/entities/quote/model';

/** What somebody chose. Our server works out the price of it again. */
export type ServiceChoice = Readonly<Record<string, string | number | boolean>>;

/** What every service does: be about a listing, make an offer, and keep a file on it. */
@Service()
export class ServiceDesk {
  private readonly listings = inject(ListingLoader);
  private readonly quotes = inject(QuoteLoader);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listings.one(id);
  }

  offer(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.quotes.one(id);
  }

  /** Whoever provides it answers at once. */
  ask(
    kind: QuoteKind,
    choice: ServiceChoice,
    listingId?: string,
  ): Promise<Quote> {
    return this.send(`offers/${kind}`, {
      choice,
      ...(listingId && { listingId }),
    });
  }

  /** What the provider knows about an offer: what was chosen, and what came of it. */
  file<File>(id: () => string | undefined): ResourceRef<File | undefined> {
    return resource({
      id: `services:${untracked(this.market.configuration).market}:file:${untracked(id)}`,
      params: id,
      loader: ({ params }) => this.read<File>(`files/${params}`),
    });
  }

  read<Answer>(
    path: string,
    params?: Readonly<Record<string, string>>,
  ): Promise<Answer> {
    return this.api.get<Answer>(this.pathTo(path), params);
  }

  send<Answer>(path: string, body: unknown): Promise<Answer> {
    return this.api.post<Answer>(this.pathTo(path), body);
  }

  private pathTo(path: string): string {
    return `markets/${this.market.configuration().market}/areas/services/${path}`;
  }
}
