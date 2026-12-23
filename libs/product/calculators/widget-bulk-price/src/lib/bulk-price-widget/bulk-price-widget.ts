import { Component, computed, inject } from '@angular/core';
import {
  AmountPipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { shareWithPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Table } from '@marketplace/design-system/table';
import {
  CHOSEN_QUANTITY,
  atQuantity,
  priceSteps,
} from '@marketplace/entities/listing/model';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { BULK_PRICE } from '../bulk-price-options';
import { nextStep } from '../next-step';

/**
 * What each one costs by how many somebody takes. The bag asks the same prices,
 * and the number here is the one in the buy box.
 */
@Component({
  selector: 'product-bulk-price-widget',
  imports: [
    AmountPipe,
    Button,
    Frame,
    MoneyPipe,
    NumberInput,
    NumberPipe,
    Table,
    TextPipe,
  ],
  templateUrl: './bulk-price-widget.html',
  styleUrl: './bulk-price-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class BulkPriceWidget {
  private readonly texts = inject(Texts);
  private readonly chosen = shareWithPage(CHOSEN_QUANTITY);
  protected readonly options = BULK_PRICE.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.steps().length > 0,
  );

  private readonly steps = computed(() => {
    const listing = this.listing.listing();
    return listing ? priceSteps(listing) : [];
  });
  protected readonly most = computed(
    () => this.listing.listing()?.quantity ?? 1,
  );
  protected readonly quantity = computed(() =>
    Math.max(1, Math.min(this.chosen() ?? 1, this.most())),
  );

  protected readonly rows = computed(() => {
    const steps = this.steps();
    const now = steps.findLast(({ from }) => from <= this.quantity());
    return steps.map((step, index) => {
      const next = steps.at(index + 1);
      const { amount } = steps[0].price;
      return {
        ...step,
        to: next && next.from - 1,
        percent: Math.round((1 - step.price.amount / amount) * 100),
        isNow: step === now,
      };
    });
  });
  protected readonly total = computed(() => {
    const listing = this.listing.listing();
    if (!listing) return undefined;
    const { price } = atQuantity(listing, this.quantity());
    return { ...price, amount: price.amount * this.quantity() };
  });

  /** Only what there is enough of. */
  protected readonly next = computed(() => {
    const next = nextStep(this.steps(), this.quantity());
    if (!next || next.step.from > this.most()) return undefined;
    const { more, step, saves } = next;
    const values = {
      count: more,
      price: this.texts.money(step.price),
      saves: this.texts.money({ ...step.price, amount: saves }),
    };
    return {
      count: step.from,
      text: saves
        ? this.texts.text('Take {count} more and pay {saves} less', values)
        : this.texts.text('With {count} more, each costs {price}', values),
    };
  });

  protected take(quantity: number | null): void {
    this.chosen.set(quantity ?? 1);
  }
}
