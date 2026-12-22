import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { NumberInput } from '@marketplace/design-system/number-input';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Money } from '@marketplace/toolkit/money';

/** One field for the amount, which can’t be too low. */
@Component({
  selector: 'purchase-bid-box-form',
  imports: [Button, MoneyPipe, NumberInput, TextPipe],
  template: `<form (submit)="$event.preventDefault(); placed.emit(amount())">
    <label [attr.for]="id">{{ 'Your bid' | text }}</label>
    <ds-number-input
      [inputId]="id"
      [value]="amount()"
      (valueChange)="typed.set($event)"
      [min]="least().amount"
      [step]="step()"
      [invalid]="isTooLow()"
      [describedBy]="id + '-hint'"
      [decreaseLabel]="'Lower' | text"
      [increaseLabel]="'Higher' | text"
    />
    <p [id]="id + '-hint'">
      {{ 'At least {amount}' | text: { amount: least() | money } }}
    </p>
    <button
      type="submit"
      dsButton
      size="large"
      wide
      [disabled]="isTooLow()"
      [loading]="busy()"
    >
      {{ submitLabel() | text }}
    </button>
  </form>`,
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 2);
    }
    label {
      font-weight: 600;
    }
    p {
      margin: 0 0 calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class BidBoxForm {
  readonly least = input.required<Money>();
  readonly submitLabel = input.required<string>();
  readonly busy = input(false);
  readonly placed = output<number>();

  protected readonly id = inject(UniqueIds).next('purchase-bid');
  /** Somebody else’s bid makes the lowest possible one go up. */
  protected readonly typed = linkedSignal<number | null>(
    () => this.least().amount,
  );
  protected readonly amount = computed(() => this.typed() ?? 0);
  protected readonly isTooLow = computed(
    () => this.amount() < this.least().amount,
  );
  protected readonly step = computed(() =>
    this.least().amount < 100 ? 1 : 10,
  );
}
