import { Service, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Money, formatMoney } from '@marketplace/toolkit/money';
import { TextValues, fillIn } from './fill-in';
import { Phrase } from './phrase';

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

  /**
   * What starts with a capital only because it stands alone, inside of a
   * sentence: `Price lists` → `price lists`. German nouns keep it, and so do
   * names such as `API keys`.
   */
  inSentence(english: string): string {
    const text = this.text(english);
    return this.language().startsWith('de') || /^\p{Lu}{2}/u.test(text)
      ? text
      : text.slice(0, 1).toLowerCase() + text.slice(1);
  }

  /** Also translates the texts it is filled in with. */
  phrase({ text, values = {} }: Phrase): string {
    const known = Object.entries(values).map(([name, value]) => [
      name,
      typeof value === 'string' ? this.text(value) : value,
    ]);
    return this.text(text, Object.fromEntries(known));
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

  /** Short, for an axis or a range: `23 Nov`. */
  day(
    date: Date | string,
    parts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' },
  ): string {
    return new Intl.DateTimeFormat(this.language(), {
      ...parts,
      timeZone: 'UTC',
    }).format(new Date(date));
  }

  /** From one day to another, without saying anything twice: `23 – 29 Nov 2026`. */
  days(from: Date | string, to: Date | string): string {
    const written = new Intl.DateTimeFormat(this.language(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).formatRange(new Date(from), new Date(to));
    // Browsers and servers put different spaces around it.
    return written.replace(/\s*–\s*/, ' – ');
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
