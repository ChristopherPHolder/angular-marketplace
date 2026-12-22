import { Pipe, PipeTransform } from '@angular/core';
import { Money } from '@marketplace/toolkit/money';
import { writeOnce } from './write-once';

/** `{{ listing.price | money }}`, and nothing while there is no price. */
@Pipe({ name: 'money', pure: false })
export class MoneyPipe implements PipeTransform {
  private readonly write = writeOnce(
    (texts, amount: number, currency: string) =>
      texts.money({ amount, currency }),
  );

  transform(money: Money | null | undefined): string {
    return money ? this.write(money.amount, money.currency) : '';
  }
}
