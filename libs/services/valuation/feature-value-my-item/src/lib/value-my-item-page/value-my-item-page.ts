import { Component, computed, inject } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { SearchField } from '@marketplace/design-system/search-field';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Switch } from '@marketplace/design-system/switch';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { ValuationStore } from '@marketplace/services/valuation/data-access';
import {
  ConditionChoice,
  PriceSpread,
} from '@marketplace/services/valuation/ui';
import {
  CONDITIONS,
  Condition,
  priceToAsk,
  valueRange,
} from '@marketplace/services/valuation/util';

/** As many as fit below without scrolling for long. */
const SHOWN = 6;

/** What something is worth: what similar ones cost, its shape, and how much time there is. */
@Component({
  selector: 'services-value-my-item-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    ConditionChoice,
    ListingRow,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    PriceSpread,
    SearchField,
    Skeleton,
    Slot,
    Switch,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './value-my-item-page.html',
  styleUrl: './value-my-item-page.scss',
})
export class ValueMyItemPage {
  private readonly store = inject(ValuationStore);

  private readonly address = injectAddressValues(
    () => ({ listing: '', words: '', condition: 'good', soon: 0 }),
    (values) => ({ ...values, condition: conditionOf(values.condition) }),
  );
  protected readonly values = this.address.values;
  protected readonly condition = computed(() =>
    conditionOf(this.values().condition),
  );
  protected readonly listing = this.store.listing(
    () => this.values().listing || undefined,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );

  protected readonly similar = this.store.similar(() => ({
    listing: this.item(),
    // Its category says more than its name, so wait for it.
    words: this.values().listing ? '' : this.values().words,
  }));
  /** Without the one it is about. */
  private readonly others = computed(() =>
    (this.similar.hasValue() ? (this.similar.value()?.items ?? []) : []).filter(
      ({ id }) => id !== this.item()?.id,
    ),
  );
  protected readonly prices = computed(() =>
    this.others().map(({ price }) => price.amount),
  );
  protected readonly range = computed(() => valueRange(this.prices()));
  protected readonly ask = computed(() => {
    const range = this.range();
    return range && priceToAsk(range, this.condition(), !!this.values().soon);
  });
  /** Those that cost about as much. */
  protected readonly closest = computed(() => {
    const ask = this.ask();
    return ask === undefined
      ? []
      : this.others()
          .toSorted(
            (one, other) =>
              Math.abs(one.price.amount - ask) -
              Math.abs(other.price.amount - ask),
          )
          .slice(0, SHOWN);
  });
  protected readonly isAsked = computed(
    () => !!this.item() || this.values().words.trim().length > 2,
  );
  protected readonly asking = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'What is it worth?',
      description:
        'What similar things cost, and a price for yours in two answers.',
    }));
  }

  protected change(changes: Partial<ReturnType<typeof this.values>>): void {
    this.address.change(changes);
  }

  protected askExpert(): Promise<boolean> {
    return this.asking.run(() => this.store.askExpert(this.item()?.id));
  }
}

function conditionOf(text: string): Condition {
  return CONDITIONS.find(({ value }) => value === text)?.value ?? 'good';
}
