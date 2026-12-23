import { Component, computed } from '@angular/core';
import {
  AmountPipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { shareWithPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import {
  CHOSEN_QUANTITY,
  atQuantity,
} from '@marketplace/entities/listing/model';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { roughly } from '@marketplace/product/basics/util';
import { injectCalculation } from '@marketplace/product/calculators/data-access';
import { NumberQuestions } from '@marketplace/product/calculators/ui';
import { howMany } from '../how-many';
import { QUANTITY_NEEDED } from '../quantity-needed-options';

/** How many to buy for a wall, a field or a party, and what they cost together. */
@Component({
  selector: 'product-quantity-needed-widget',
  imports: [AmountPipe, Button, Frame, MoneyPipe, NumberQuestions, TextPipe],
  templateUrl: './quantity-needed-widget.html',
  styleUrl: './quantity-needed-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class QuantityNeededWidget {
  private readonly chosen = shareWithPage(CHOSEN_QUANTITY);
  protected readonly options = QUANTITY_NEEDED.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.options.asks.length > 0 && this.enoughFor() > 0,
  );
  protected readonly sums = injectCalculation(
    this.listing,
    () => this.options.asks,
  );

  protected readonly enoughFor = computed(
    () =>
      this.listing.amount(this.options.field)?.value ?? this.options.enoughFor,
  );
  protected readonly result = computed(() => {
    const many = howMany(this.sums.answers(), this.options, this.enoughFor());
    return { ...many, needed: roughly(many.needed), left: roughly(many.left) };
  });
  protected readonly price = computed(() => {
    const listing = this.listing.listing();
    const { count } = this.result();
    if (!listing || !count) return undefined;
    const { price } = atQuantity(listing, count);
    return { ...price, amount: price.amount * count };
  });

  protected readonly inStock = computed(
    () => this.listing.listing()?.quantity ?? 0,
  );
  protected readonly isEnough = computed(
    () => this.result().count <= this.inStock(),
  );
  protected readonly isTaken = computed(
    () => this.chosen() === this.result().count,
  );
  protected readonly canTake = computed(
    () =>
      this.options.takes &&
      this.isEnough() &&
      this.result().count > 0 &&
      this.listing.listing()?.saleMode === 'fixed-price',
  );

  protected take(): void {
    this.chosen.set(this.result().count);
  }
}
