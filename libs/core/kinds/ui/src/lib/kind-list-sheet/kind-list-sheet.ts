import { Texts } from '@marketplace/core/localization/util';
import { Component, computed, inject, input } from '@angular/core';
import {
  Kind,
  KindField,
  Thing,
  currencyOf,
  isSummed,
  numberOf,
  tellingFields,
  writeValue,
} from '@marketplace/core/kinds/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { KindValuePipe } from '../kind-value-pipe';

/** All of them as one table for paper, with sums below. */
@Component({
  selector: 'core-kind-list-sheet',
  imports: [KindValuePipe, NumberPipe, TextPipe],
  templateUrl: './kind-list-sheet.html',
  styleUrl: './kind-list-sheet.scss',
})
export class KindListSheet<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly texts = inject(Texts);

  protected readonly fields = computed(() => tellingFields(this.kind(), 7));
  /** Empty below what can’t be added up. */
  protected readonly sums = computed(() =>
    this.fields().some(isSummed)
      ? this.fields().map((field) => (isSummed(field) ? this.sumOf(field) : ''))
      : undefined,
  );

  protected print(): void {
    globalThis.print?.();
  }

  private sumOf(field: KindField): string {
    const amount = this.all().reduce(
      (sum, one) => sum + numberOf(one, field),
      0,
    );
    const currency = currencyOf(this.all(), field);
    return writeValue(
      this.texts,
      field,
      field.kind === 'money' ? { amount, currency } : amount,
    );
  }
}
