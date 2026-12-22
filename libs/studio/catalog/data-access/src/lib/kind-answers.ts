import { Service, Signal, computed, inject, resource } from '@angular/core';
import { hasValue } from '@marketplace/core/catalog/util';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Enough to say how things are, and still one request. */
const LOOKED_AT = 100;

/** What sellers answered so far about one kind of listing. */
export interface AnswersOfKind {
  /** Every listing of the kind. */
  readonly listings: number;
  /** The newest of them: that many were read. */
  readonly read: number;
  /** One to show a change on. */
  readonly example?: Listing;
  /** How many of those that were read say this. */
  readonly answered: (attribute: string) => number;
}

/** Looks at real listings before somebody changes what is asked about them. */
@Service()
export class KindAnswers {
  private readonly listings = inject(ListingLoader);
  private readonly repository = inject(ListingRepository);

  /** How many listings there are of each kind. Call it where `inject()` works. */
  counts(
    kinds: () => readonly string[],
  ): Signal<ReadonlyMap<string, number> | undefined> {
    const wanted = computed(kinds, {
      equal: (one, other) => one.join() === other.join(),
    });
    const counts = resource({
      params: wanted,
      loader: ({ params }) =>
        Promise.all(params.map((kind) => this.count(kind))),
    });
    return computed(() =>
      counts.hasValue() ? new Map(counts.value()) : undefined,
    );
  }

  /** Missing while it loads, and when it can't. Call it where `inject()` works. */
  of(kind: () => string | undefined): Signal<AnswersOfKind | undefined> {
    const page = this.listings.list(() => {
      const type = kind();
      return type === undefined
        ? undefined
        : { filters: { type }, pageSize: LOOKED_AT };
    });
    return computed(() => {
      if (!page.hasValue()) return undefined;
      const { items, total } = page.value();
      return {
        listings: total,
        read: items.length,
        example: items.at(0),
        answered: (attribute) =>
          items.filter(({ attributes }) => hasValue(attributes[attribute]))
            .length,
      };
    });
  }

  private async count(type: string): Promise<readonly [string, number]> {
    const { total } = await this.repository.list({
      filters: { type },
      pageSize: 1,
    });
    return [type, total];
  }
}
