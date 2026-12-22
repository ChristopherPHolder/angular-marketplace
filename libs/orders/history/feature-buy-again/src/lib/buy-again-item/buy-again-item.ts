import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { NumberInput } from '@marketplace/design-system/number-input';
import {
  Listing,
  isListingAvailable,
} from '@marketplace/entities/listing/model';
import { BoughtBefore, isDueAgain } from '@marketplace/orders/history/util';
import { Money } from '@marketplace/toolkit/money';

/** Something from an earlier order, at today’s price. It may be gone by now. */
@Component({
  selector: 'orders-buy-again-item',
  imports: [
    Badge,
    Button,
    Checkbox,
    DatePipe,
    Image,
    Link,
    MarketLink,
    MoneyPipe,
    NumberInput,
    TextPipe,
  ],
  templateUrl: './buy-again-item.html',
  styleUrl: './buy-again-item.scss',
})
export class BuyAgainItem {
  private readonly actions = inject(Actions);

  readonly item = input.required<BoughtBefore>();
  /** How it is offered today. Nothing when it isn’t any more. */
  readonly listing = input<Listing>();
  readonly chosen = input(false, { transform: booleanAttribute });
  readonly chosenChange = output<boolean>();
  /** How many somebody wants this time. */
  readonly quantityChange = output<number>();

  protected readonly isForSale = computed(() => {
    const listing = this.listing();
    return listing !== undefined && isListingAvailable(listing);
  });
  protected readonly isDue = computed(() => isDueAgain(this.item()));
  /** As many as the last time, unless there are fewer left. */
  protected readonly quantity = linkedSignal(() =>
    Math.min(
      this.item().last.quantity,
      Math.max(1, this.listing()?.quantity ?? 1),
    ),
  );
  /** How much more it costs than the last time. Less is below zero. */
  protected readonly change = computed((): Money | undefined => {
    const { price } = this.item().last;
    const now = this.listing()?.price;
    return now?.currency === price.currency && now.amount !== price.amount
      ? { ...now, amount: Math.round((now.amount - price.amount) * 100) / 100 }
      : undefined;
  });

  protected ask(quantity: number | null): void {
    this.quantity.set(quantity ?? 1);
    this.quantityChange.emit(this.quantity());
  }

  protected add(): void {
    void this.actions.run({
      name: 'bag.add',
      params: {
        listingId: this.item().listingId,
        quantity: String(this.quantity()),
      },
    });
  }
}
