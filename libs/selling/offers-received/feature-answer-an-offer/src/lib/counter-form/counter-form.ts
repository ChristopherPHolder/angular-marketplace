import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Offer } from '@marketplace/entities/offer/model';
import { AmountIdeas } from '@marketplace/entities/offer/ui';
import {
  counterIdeas,
  counterProblem,
} from '@marketplace/selling/offers-received/util';

/** A price in between. The ideas are a start, and any other price is fine as well. */
@Component({
  selector: 'selling-counter-form',
  imports: [AmountIdeas, Button, FormField, Input, TextPipe],
  template: `<entity-amount-ideas
      [ideas]="ideas()"
      [wanted]="wanted()"
      (chosen)="change('' + $event)"
    />
    <form (submit)="send($event)">
      <ds-form-field
        [label]="'You ask for' | text"
        [note]="offer().askingPrice.currency"
        [error]="shownProblem() | text"
      >
        <input
          dsInput
          type="number"
          inputmode="decimal"
          min="0"
          step="any"
          [value]="written()"
          (valueChange)="change($event)"
        />
      </ds-form-field>
      <button dsButton type="submit" [loading]="busy()">
        {{ 'Ask for this price' | text }}
      </button>
    </form>`,
  styles: `
    :host,
    form {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class CounterForm {
  readonly offer = input.required<Offer>();
  readonly busy = input(false, { transform: booleanAttribute });
  /** While somebody still thinks about it, for the line with all prices. */
  readonly thought = output<number | undefined>();
  readonly asked = output<number>();

  protected readonly ideas = computed(() => counterIdeas(this.offer()));
  protected readonly written = linkedSignal(() => {
    this.offer();
    return '';
  });
  protected readonly wanted = computed(() => {
    const written = this.written().trim();
    return written ? Number(written) : null;
  });
  private readonly wasSent = signal(false);
  protected readonly shownProblem = computed(() =>
    this.wasSent() ? (counterProblem(this.offer(), this.wanted()) ?? '') : '',
  );

  protected change(written: string): void {
    this.written.set(written);
    this.thought.emit(this.wanted() || undefined);
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    const wanted = this.wanted();
    if (wanted && !this.shownProblem()) this.asked.emit(wanted);
  }
}
