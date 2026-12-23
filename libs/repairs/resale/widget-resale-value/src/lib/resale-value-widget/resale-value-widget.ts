import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  RESALE_VALUE_FIELDS,
  ResaleValueNumbers,
  workOutResaleValue,
} from '../resale-value-numbers';
import {
  ResaleValueOptions,
  readResaleValueOptions,
} from '../resale-value-options';

/** What a repaired item can bring, after what it cost. */
@Component({
  selector: 'repairs-resale-value-widget',
  imports: [AmountPipe, NumberPlay, TextPipe],
  templateUrl: './resale-value-widget.html',
  styleUrl: './resale-value-widget.scss',
})
export class ResaleValueWidget {
  private readonly widget = injectWidget<ResaleValueOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readResaleValueOptions(this.widget.options);
  private readonly typed = signal<Partial<ResaleValueNumbers>>({});
  protected readonly numbers = computed((): ResaleValueNumbers => {
    const { price, share, parts, hours, rate } = this.options;
    return { price, share, parts, hours, rate, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutResaleValue(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof ResaleValueNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = RESALE_VALUE_FIELDS;
}
