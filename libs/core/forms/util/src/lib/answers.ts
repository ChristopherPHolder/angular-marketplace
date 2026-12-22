import { FormValues } from './form-schema';

/**
 * Reads what somebody filled in as what a backend takes:
 *
 * ```ts
 * const answers = new Answers(flow.answers());
 * return { title: answers.text('title'), price: answers.money('price', 'EUR') };
 * ```
 */
export class Answers {
  constructor(private readonly values: FormValues) {}

  has(name: string): boolean {
    return Boolean(this.values[name]);
  }

  /** Without spaces around it. Empty when nobody answered. */
  text(name: string): string {
    const value = this.values[name];
    return typeof value === 'string' ? value.trim() : '';
  }

  number(name: string): number {
    return Number(this.values[name]) || 0;
  }

  money(
    name: string,
    currency: string,
  ): { readonly amount: number; readonly currency: string } {
    return { amount: this.number(name), currency };
  }

  /** Today when nobody chose one. */
  day(name: string): string {
    return this.text(name) || new Date().toISOString().slice(0, 10);
  }

  isYes(name: string): boolean {
    return this.values[name] === true;
  }

  /** What was written with commas between. */
  list(name: string): readonly string[] {
    return this.text(name)
      .split(',')
      .map((one) => one.trim())
      .filter(Boolean);
  }

  /** One of a few values, which the form made sure of. */
  choice<Value extends string>(name: string, otherwise: Value): Value {
    return (this.text(name) as Value) || otherwise;
  }
}
