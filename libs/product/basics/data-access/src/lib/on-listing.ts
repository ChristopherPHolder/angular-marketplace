import { ResourceRef, Signal, computed, inject } from '@angular/core';
import {
  AttributeValues,
  textIn,
  textsIn,
} from '@marketplace/core/catalog/util';
import {
  AttributeDefinition,
  ListingType,
  MarketStore,
} from '@marketplace/core/configuration/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  Amount,
  Lines,
  NO_LINES,
  Shown,
  ShownState,
  WhenEmpty,
  amountIn,
  linesIn,
} from '@marketplace/product/basics/util';

const NOTHING_SAID: AttributeValues = {};

/**
 * The listing a widget or a page is about, and what its seller said about it.
 * Fields go by the name the market gave them, and one that doesn't exist or
 * isn't filled in is just missing.
 */
export class OnListing implements Shown {
  private readonly market = inject(MarketStore);
  private readonly loading: ResourceRef<Listing | undefined>;

  readonly listing: Signal<Listing | undefined> = computed(() =>
    this.loading.hasValue() ? this.loading.value() : undefined,
  );
  readonly values = computed(() => this.listing()?.attributes ?? NOTHING_SAID);
  /** What the market asks about this kind of listing. */
  readonly kind = computed((): ListingType | undefined => {
    const type = this.listing()?.type;
    return type === undefined
      ? undefined
      : this.market.configuration().catalog[type];
  });

  readonly state = computed((): ShownState => {
    if (!this.id()) return 'nowhere';
    if (!this.listing()) return this.loading.error() ? 'failed' : 'loading';
    return this.hasSomething() ? 'shown' : 'empty';
  });
  /** For the widget itself, so the page can close the gap. */
  readonly isHidden = computed(
    () =>
      this.whenEmpty === 'hide' && ['nowhere', 'empty'].includes(this.state()),
  );

  constructor(
    readonly id: () => string | undefined,
    private readonly hasSomething: () => boolean,
    private readonly whenEmpty: WhenEmpty = 'say',
    readonly label?: string,
  ) {
    // It asks for the id at once, so that comes first.
    this.loading = inject(ListingLoader).one(id);
  }

  retry(): void {
    this.loading.reload();
  }

  field(name: string): AttributeDefinition | undefined {
    return this.kind()?.attributes.find((one) => one.name === name);
  }

  text(name: string): string | undefined {
    return textIn(this.values()[name]);
  }

  texts(name: string): readonly string[] {
    return textsIn(this.values()[name]);
  }

  amount(name: string): Amount | undefined {
    return amountIn(this.values()[name], this.field(name));
  }

  /** What stands in a table. */
  lines(name: string): Lines {
    const field = this.field(name);
    return field ? linesIn(this.values()[name], field) : NO_LINES;
  }
}

/**
 * For a widget about one listing:
 *
 * ```ts
 * host: { '[hidden]': 'listing.isHidden()' }
 * …
 * readonly listing = injectListing(this.options.whenEmpty, () => this.marks().length > 0);
 * ```
 *
 * @param hasSomething whether there is anything to show, once it is loaded
 */
export function injectListing(
  whenEmpty: WhenEmpty,
  hasSomething: () => boolean,
): OnListing {
  const { context, label } = injectWidget();
  return new OnListing(
    () => context['listingId'],
    hasSomething,
    whenEmpty,
    label,
  );
}

/**
 * For a page about one listing, by the `:id` in its address:
 * `readonly listing = injectListingOfPage(() => this.tables().length > 0);`
 */
export function injectListingOfPage(hasSomething: () => boolean): OnListing {
  return new OnListing(injectRouteId(), hasSomething);
}
