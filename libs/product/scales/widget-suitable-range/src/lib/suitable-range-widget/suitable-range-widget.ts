import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { shareBetween } from '@marketplace/product/basics/util';
import { Fit, Range, fitOf, rangeIn, scaleAround } from '../fit-of';
import { SUITABLE_RANGE } from '../suitable-range-options';

const VERDICTS: Readonly<Record<Fit, string>> = {
  best: 'That’s where it is at its best',
  fits: 'Yes, that fits',
  below: 'That’s too little for this one',
  above: 'That’s too much for this one',
};

/** The part of a scale something is made for, and whether that is you. */
@Component({
  selector: 'product-suitable-range-widget',
  imports: [FormField, Frame, NumberInput, TextPipe],
  templateUrl: './suitable-range-widget.html',
  styleUrl: './suitable-range-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class SuitableRangeWidget {
  private readonly texts = inject(Texts);
  protected readonly options = SUITABLE_RANGE.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.suits() !== undefined,
  );

  private readonly suits = computed(() =>
    rangeIn(this.listing.values()[this.options.field]),
  );
  private readonly best = computed(() =>
    rangeIn(this.listing.values()[this.options.best]),
  );
  protected readonly unit = computed(
    () => this.options.unit || this.listing.field(this.options.field)?.unit,
  );
  protected readonly scale = computed(() =>
    scaleAround(this.suits() ?? {}, this.options),
  );
  protected readonly bars = computed(() => ({
    suits: this.barOf(this.suits()),
    best: this.barOf(this.best()),
  }));

  protected readonly mine = signal<number | null>(null);
  protected readonly myPlace = computed(() => {
    const mine = this.mine();
    return mine === null ? undefined : this.percentOf(mine);
  });
  protected readonly verdict = computed(() => {
    const mine = this.mine();
    const suits = this.suits();
    return mine === null || !suits
      ? ''
      : VERDICTS[fitOf(mine, suits, this.best())];
  });

  protected write(value: number): string {
    return this.texts.amount(value, this.unit());
  }

  private barOf(range: Range | undefined) {
    if (!range) return undefined;
    const { from, to } = range;
    const start = from === undefined ? 0 : this.percentOf(from);
    const end = to === undefined ? 100 : this.percentOf(to);
    return { start, length: Math.max(1, end - start), text: this.say(range) };
  }

  private say({ from, to }: Range): string {
    if (from === undefined) {
      return this.texts.text('Up to {to}', { to: this.write(to ?? 0) });
    }
    if (to === undefined) {
      return this.texts.text('From {from}', { from: this.write(from) });
    }
    if (from === to) return this.write(from);
    return this.texts.text('{from} to {to}', {
      from: this.texts.number(from),
      to: this.write(to),
    });
  }

  private percentOf(value: number): number {
    const { from, to } = this.scale();
    return Math.round(shareBetween(value, from, to) * 1000) / 10;
  }
}
