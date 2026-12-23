import { Component, computed, signal } from '@angular/core';
import { NumberPlay } from '@marketplace/core/forms/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  TRADE_IN_VALUE_FIELDS,
  TradeInValueNumbers,
  workOutTradeInValue,
} from '../trade-in-value-numbers';
import {
  TradeInValueOptions,
  readTradeInValueOptions,
} from '../trade-in-value-options';

/** About what the market gives for something used. */
@Component({
  selector: 'repairs-trade-in-value-widget',
  imports: [AmountPipe, NumberPlay, TextPipe],
  templateUrl: './trade-in-value-widget.html',
  styleUrl: './trade-in-value-widget.scss',
})
export class TradeInValueWidget {
  private readonly widget = injectWidget<TradeInValueOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTradeInValueOptions(this.widget.options);
  private readonly typed = signal<Partial<TradeInValueNumbers>>({});
  protected readonly numbers = computed((): TradeInValueNumbers => {
    const { price, years, condition } = this.options;
    return { price, years, condition, ...this.typed() };
  });
  protected readonly result = computed(() =>
    workOutTradeInValue(this.numbers()),
  );

  protected change({
    name,
    value,
  }: {
    readonly name: keyof TradeInValueNumbers;
    readonly value: number;
  }): void {
    this.typed.update((typed) => ({ ...typed, [name]: value }));
  }
  protected readonly fields = TRADE_IN_VALUE_FIELDS;
}
