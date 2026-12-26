import { Pipe, PipeTransform } from '@angular/core';
import { Money } from '@marketplace/toolkit/money';
import { writeOnce } from './write-once';

/** `{{ listing.price | money }}`, and nothing while there is no price. */
@Pipe({ name: 'money', pure: false })
export class MoneyPipe implements PipeTransform {
  private readonly write = writeOnce(
    (texts, amount: number, currency: string, symbol?: 'usual' | 'narrow') =>
      texts.money({ amount, currency }, symbol),
  );

  /** @param symbol `narrow` writes `$` for every kind of dollar */
  transform(
    money: Money | null | undefined,
    symbol?: 'usual' | 'narrow',
  ): string {
    return money ? this.write(money.amount, money.currency, symbol) : '';
  }
}
