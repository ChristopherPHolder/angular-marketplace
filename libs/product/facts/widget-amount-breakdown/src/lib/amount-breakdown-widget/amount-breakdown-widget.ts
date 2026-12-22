import { Component, computed } from '@angular/core';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { amountIn, roughly } from '@marketplace/product/basics/util';
import { AMOUNT_BREAKDOWN } from '../amount-breakdown-options';
import { Part, arrange, sharesOf } from '../parts-of';

/** What something consists of, as one bar, with how much of each that is. */
@Component({
  selector: 'product-amount-breakdown-widget',
  imports: [AmountPipe, Frame, NumberPipe, TextPipe],
  templateUrl: './amount-breakdown-widget.html',
  styleUrl: './amount-breakdown-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class AmountBreakdownWidget {
  protected readonly options = AMOUNT_BREAKDOWN.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.parts().length > 0,
  );

  protected readonly parts = computed(() => {
    const parts = arrange(this.named(), this.options.smallBelow);
    return parts.map((part, index) => ({
      ...part,
      amount: this.amountOf(part),
      // Each a bit lighter than the one before.
      strength: 100 - (index / parts.length) * 80,
    }));
  });

  private readonly named = computed((): readonly Part[] => {
    const value = this.listing.values()[this.options.field];
    const shares = sharesIn(value);
    if (shares.length) return shares;
    return sharesOf(
      this.written().flatMap(({ name, amount }) =>
        amount ? [{ name, value: amount.value }] : [],
      ),
    );
  });
  /** A table with what in the first column and how much in the second. */
  private readonly written = computed(() => {
    const { columns, lines } = this.listing.lines(this.options.field);
    const [what, howMuch] = columns;
    if (!howMuch) return [];
    return lines.map((line) => ({
      name: line[what.name],
      amount: amountIn(line[howMuch.name], howMuch),
    }));
  });
  private readonly unit = computed(
    () => this.written().find(({ amount }) => amount)?.amount?.unit,
  );

  private amountOf(part: Part) {
    const unit = this.unit();
    const value =
      part.value ?? part.parts?.reduce((sum, one) => sum + (one.value ?? 0), 0);
    // What is written in percent is a share, and no amount.
    if (value && unit !== '%') return { value: roughly(value), unit };
    const whole = this.listing.amount(this.options.whole);
    return (
      whole && { ...whole, value: roughly((whole.value * part.share) / 100) }
    );
  }
}

/** `[{ name: 'Wool', share: 80 }]` */
function sharesIn(value: unknown): readonly Part[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((one) => {
    const { name, share } = Object(one) as Record<string, unknown>;
    return typeof name === 'string' && typeof share === 'number'
      ? [{ name, share }]
      : [];
  });
}
