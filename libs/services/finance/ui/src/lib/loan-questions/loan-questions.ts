import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NumberPlay, PlayedNumber } from '@marketplace/core/forms/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import { LoanWish, PRICES, limitsOf } from '@marketplace/services/finance/util';

/** How much, how much of it now, and for how long. The sliders only go as far as somebody lends. */
@Component({
  selector: 'services-loan-questions',
  imports: [FormField, NumberInput, NumberPlay, TextPipe],
  template: `
    @if (!fixedPrice()) {
      <ds-form-field [label]="'Price' | text" [note]="currency()">
        <ds-number-input
          [min]="prices.from"
          [max]="prices.to"
          [step]="500"
          [value]="wish().price"
          [decreaseLabel]="'Less' | text"
          [increaseLabel]="'More' | text"
          (valueChange)="setPrice($event)"
        />
      </ds-form-field>
    }
    <core-number-play
      [fields]="questions()"
      [values]="answers()"
      (changed)="answer($event.name, $event.value)"
    />
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
  `,
})
export class LoanQuestions {
  private readonly market = inject(MarketStore);

  readonly wish = input.required<LoanWish>();
  /** For a listing whose price nobody can change. */
  readonly fixedPrice = input(false, { transform: booleanAttribute });
  readonly changed = output<Partial<LoanWish>>();

  protected readonly prices = PRICES;
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly answers = computed(() => ({
    down: this.wish().down,
    months: this.wish().months,
  }));
  protected readonly questions = computed(
    (): readonly PlayedNumber<'down' | 'months'>[] => {
      const { down, months } = limitsOf(this.wish());
      return [
        {
          name: 'down',
          label: 'You pay at once',
          unit: 'money',
          min: down.from,
          max: down.to,
          step: down.step,
        },
        {
          name: 'months',
          label: 'You pay it back over',
          unit: 'months',
          min: months.from,
          max: months.to,
          step: months.step,
        },
      ];
    },
  );

  protected answer(question: 'down' | 'months', value: number): void {
    this.changed.emit({ [question]: value });
  }

  protected setPrice(price: number | null): void {
    // Halfway through typing there is no price yet, or a very small one.
    if (price && price >= PRICES.from) this.changed.emit({ price });
  }
}
