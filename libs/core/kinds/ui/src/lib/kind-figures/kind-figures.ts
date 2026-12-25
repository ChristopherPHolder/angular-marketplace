import { Texts } from '@marketplace/core/localization/util';
import { Component, computed, inject, input } from '@angular/core';
import {
  Kind,
  KindField,
  Thing,
  currencyOf,
  isKnown,
  isSummed,
  numberFields,
  numberOf,
  valueOf,
  writeValue,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** The numbers of all of them together: lowest, middle, highest and sum. */
@Component({
  selector: 'core-kind-figures',
  imports: [TextPipe],
  templateUrl: './kind-figures.html',
  styleUrl: './kind-figures.scss',
})
export class KindFigures<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly texts = inject(Texts);

  protected readonly figures = computed(() =>
    numberFields(this.kind())
      .slice(0, 6)
      .map((field) => ({ field, numbers: this.numbersOf(field) })),
  );

  private numbersOf(field: KindField) {
    const known = this.all()
      .filter((one) => isKnown(valueOf(one, field.name)))
      .map((one) => numberOf(one, field))
      .sort((a, b) => a - b);
    if (!known.length) return [];
    const currency = currencyOf(this.all(), field);
    const say = (label: string, amount: number) => ({
      label,
      text: writeValue(
        this.texts,
        field,
        field.kind === 'money' ? { amount, currency } : amount,
      ),
    });
    return [
      say('Lowest', known[0]),
      say('Middle', known[Math.floor(known.length / 2)]),
      say('Highest', known[known.length - 1]),
      ...(isSummed(field)
        ? [
            say(
              'Together',
              known.reduce((total, value) => total + value, 0),
            ),
          ]
        : []),
    ];
  }
}
