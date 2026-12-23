import { ResourceRef, Service, inject } from '@angular/core';
import { Maps } from '@marketplace/core/maps/data-access';
import { FoundPlace, MapShape } from '@marketplace/core/maps/util';
import { Listing } from '@marketplace/entities/listing/model';
import { Quote } from '@marketplace/entities/quote/model';
import {
  OfferRequest,
  ServiceDesk,
} from '@marketplace/services/overview/data-access';
import {
  TransportChoice,
  writePlace,
} from '@marketplace/services/transport/util';
import { Day } from '@marketplace/toolkit/dates';
import { Bounds } from '@marketplace/toolkit/geometry';

/** What the driver knows: the choice, with its places written as in an address. */
export interface TransportFile {
  readonly choice: Omit<TransportChoice, 'from' | 'to' | 'day'> & {
    readonly from: string;
    readonly to: string;
    readonly day: Day | '';
  };
}

/** Bringing things from one place to another. */
@Service()
export class TransportStore {
  private readonly desk = inject(ServiceDesk);
  private readonly request = inject(OfferRequest);
  private readonly maps = inject(Maps);

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.desk.listing(id);
  }

  offer(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.desk.offer(id);
  }

  file(id: () => string | undefined): ResourceRef<TransportFile | undefined> {
    return this.desk.file<TransportFile>(id);
  }

  /** Places with this name. Nothing for a few letters. */
  places(text: () => string): ResourceRef<readonly FoundPlace[] | undefined> {
    return this.maps.places(text);
  }

  /** The ground below a route. */
  ground(
    bounds: () => Bounds | undefined,
  ): ResourceRef<readonly MapShape[] | undefined> {
    return this.maps.shapes(bounds);
  }

  /** Opens the offer when there is one. */
  ask(choice: TransportChoice, listingId?: string): Promise<void> {
    const { from, to, day = '', ...rest } = choice;
    return this.request.open(
      'transport',
      { ...rest, from: writePlace(from), to: writePlace(to), day },
      listingId,
    );
  }
}
