import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TAX_ESTIMATE_FIELDS,
  TaxEstimateNumbers,
  workOutTaxEstimate,
} from '../tax-estimate-numbers';
import {
  TaxEstimateOptions,
  readTaxEstimateOptions,
} from '../tax-estimate-options';

/** What of a price goes to the state. */
@Component({
  selector: 'purchase-tax-estimate-widget',
  imports: [AmountPipe, NumberPlay, TextPipe],
  templateUrl: './tax-estimate-widget.html',
  styleUrl: './tax-estimate-widget.scss',
})
export class TaxEstimateWidget {
  private readonly widget = injectWidget<TaxEstimateOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTaxEstimateOptions(this.widget.options);
  private readonly typed = signal<Partial<TaxEstimateNumbers>>({});
  protected readonly numbers = computed((): TaxEstimateNumbers => {
    const { price, rate } = this.options;
    return { price, rate, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutTaxEstimate(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof TaxEstimateNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = TAX_ESTIMATE_FIELDS;
}
