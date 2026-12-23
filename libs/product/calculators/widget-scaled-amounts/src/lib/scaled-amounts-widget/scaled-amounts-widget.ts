import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Select } from '@marketplace/design-system/select';
import {
  MyUnits,
  injectListing,
} from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { roughly } from '@marketplace/product/basics/util';
import { enoughFor, partsIn } from '../scale-amount';
import { SCALED_AMOUNTS } from '../scaled-amounts-options';

/**
 * Every amount of a recipe or a mixture for as many as somebody needs, or for as
 * much as they still have of one thing.
 */
@Component({
  selector: 'product-scaled-amounts-widget',
  imports: [FormField, Frame, NumberInput, Select, TextPipe],
  templateUrl: './scaled-amounts-widget.html',
  styleUrl: './scaled-amounts-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class ScaledAmountsWidget {
  private readonly texts = inject(Texts);
  private readonly units = inject(MyUnits);
  protected readonly options = SCALED_AMOUNTS.read(injectWidget().options);
  protected readonly listing = injectListing(this.options.whenEmpty, () =>
    this.known().some(({ amount }) => amount),
  );

  private readonly known = computed(() =>
    partsIn(this.listing.lines(this.options.field), this.options),
  );
  /** What the amounts were written for. */
  private readonly usual = computed(
    () =>
      this.listing.amount(this.options.countField)?.value || this.options.count,
  );
  protected readonly count = linkedSignal(() => this.usual());

  protected readonly parts = computed(() =>
    this.known().map(({ name, amount, written }) => {
      if (!amount) return { name, text: this.texts.text(written) };
      const { value, unit } = this.units.readable({
        ...amount,
        value: (amount.value * this.count()) / this.usual(),
      });
      return { name, text: this.texts.amount(roughly(value), unit) };
    }),
  );

  /** What somebody has only so much of, by its name. */
  protected readonly scarce = signal('');
  protected readonly choices = computed(() =>
    this.known()
      .filter(({ amount }) => amount)
      .map(({ name }) => ({ value: name, label: this.texts.text(name) })),
  );
  protected readonly scarcePart = computed(
    () => this.known().find(({ name }) => name === this.scarce())?.amount,
  );
  protected readonly isTooLittle = signal(false);

  protected set(count: number | null): void {
    this.isTooLittle.set(false);
    this.count.set(count ?? this.usual());
  }

  protected has(much: number | null): void {
    const part = this.scarcePart();
    if (!part || !much) return;
    const count = enoughFor(much, part.value, {
      count: this.usual(),
      step: this.options.step,
    });
    this.isTooLittle.set(count === 0);
    if (count) this.count.set(Math.min(count, this.options.most));
  }
}
