import { Service, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Money, formatMoney } from '@marketplace/toolkit/money';
import { TextValues, fillIn } from './fill-in';

/** Words, prices, dates and numbers the way this market writes them. */
@Service()
export class Texts {
  private readonly market = inject(MarketStore);

  readonly language = computed(() => this.market.configuration().language);

  /** @param english the text in the code, which is also the key a market replaces it by */
  text(english: string, values?: TextValues): string {
    return fillIn(
      this.market.configuration().texts[english] ?? english,
      values,
    );
  }

  money(money: Money): string {
    return formatMoney(money, this.language());
  }

  date(
    date: Date | string,
    style: Intl.DateTimeFormatOptions['dateStyle'] = 'medium',
  ): string {
    // The server and the browser must write the same day.
    return new Intl.DateTimeFormat(this.language(), {
      dateStyle: style,
      timeZone: 'UTC',
    }).format(new Date(date));
  }

  number(value: number, options?: Intl.NumberFormatOptions): string {
    return new Intl.NumberFormat(this.language(), options).format(value);
  }

  /** @param unit `money` in the currency of the market, `%`, or a word such as `km` */
  amount(value: number, unit = ''): string {
    if (unit === 'money') {
      const { currency } = this.market.configuration();
      return this.money({ amount: value, currency });
    }
    if (unit === '%') {
      return this.number(value, { style: 'unit', unit: 'percent' });
    }
    const written = this.number(value);
    return unit ? `${written} ${this.text(unit)}` : written;
  }
}
