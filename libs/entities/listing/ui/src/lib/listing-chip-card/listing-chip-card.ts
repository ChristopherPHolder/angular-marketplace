import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeWithValue, hasValue } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import {
  Listing,
  LISTING_KIND,
  listingPrice,
} from '@marketplace/entities/listing/model';
import {
  OpenedHere,
  Opening,
} from '@marketplace/interactions/opening-a-listing';
import { ListingPicture } from '../listing-picture/listing-picture';

/** Name, price and every fact of a card in a chip of its own, with labels on the picture. */
@Component({
  selector: 'entity-listing-chip-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    Field,
    KindLabel,
    ListingPicture,
    MarketLink,
    MoneyPipe,
    Opening,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './listing-chip-card.html',
  styleUrl: './listing-chip-card.scss',
})
export class ListingChipCard {
  protected readonly listingKind = LISTING_KIND;
  readonly listing = input.required<Listing>();
  /** The page about it, within the market: `listing/details/demo:12`. */
  readonly link = input<string>();
  /** Says who sells it. */
  readonly seller = input(false, { transform: booleanAttribute });
  /** Set it when `opened` is handled. Without it, a click always goes to the page. */
  readonly openHere = input(false, { transform: booleanAttribute });
  /** Somebody wants to see it here, the way the market chose. */
  readonly opened = output<OpenedHere>();

  private readonly market = inject(MarketStore).configuration;
  protected readonly price = computed(() => listingPrice(this.listing()));
  /** Only a market with several has to say which one it is. */
  protected readonly currency = computed(() => {
    const isOneOfSeveral = (this.market().selling?.currencies?.length ?? 0) > 1;
    return isOneOfSeveral && !this.price().onRequest
      ? this.listing().price.currency
      : undefined;
  });
  private readonly answers = computed<readonly AttributeWithValue[]>(() => {
    const { attributes, type } = this.listing();
    const asked = this.market().catalog[type]?.attributes ?? [];
    return asked
      .map((attribute) => ({ attribute, value: attributes[attribute.name] }))
      .filter(({ value }) => hasValue(value));
  });
  protected readonly facts = computed(() =>
    this.answers().filter(({ attribute }) => attribute.onCard),
  );
  protected readonly labels = computed(() =>
    this.answers().filter(({ attribute }) => attribute.onPicture),
  );
}
