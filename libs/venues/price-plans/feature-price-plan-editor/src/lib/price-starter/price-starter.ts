import { Component, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { NumberField } from '@marketplace/venues/halls/ui';
import { PriceDraft } from '@marketplace/venues/price-plans/data-access';
import { zonesByDistance } from '@marketplace/venues/price-plans/util';

const FRONT = { label: 'At the front' };
const MIDDLE = { label: 'In the middle' };
const BACK = { label: 'At the back' };
const STARTS = [
  { label: 'One price for everybody', zones: [{ label: 'All places' }] },
  { label: 'Front and back', zones: [FRONT, BACK] },
  { label: 'Front, middle and back', zones: [FRONT, MIDDLE, BACK] },
];

/** Prices for the whole hall with one press. All of it can be changed afterwards. */
@Component({
  selector: 'venues-price-starter',
  imports: [Button, NumberField, TextPipe],
  template: `
    <p>{{ 'Closer to the stage costs more. Change it afterwards.' | text }}</p>
    <venues-number-field
      label="The cheapest place"
      [unit]="currency()"
      [min]="0"
      [max]="99999"
      [(value)]="amount"
    />
    @for (one of starts; track one.label) {
      <button
        dsButton
        type="button"
        variant="secondary"
        (click)="begin(one.zones)"
      >
        {{ one.label | text }}
      </button>
    }
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }

    p {
      margin: 0;
    }
  `,
})
export class PriceStarter {
  readonly currency = input.required<string>();

  private readonly draft = inject(PriceDraft);
  private readonly texts = inject(Texts);
  protected readonly amount = signal(20);
  protected readonly starts = STARTS;

  protected begin(zones: readonly { readonly label: string }[]): void {
    this.draft.replace(
      zonesByDistance(
        this.draft.plan(),
        zones.map(({ label }) => this.texts.text(label)),
        { amount: this.amount(), currency: this.currency() },
      ),
    );
  }
}
