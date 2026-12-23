import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Link } from '@marketplace/design-system/link';
import {
  MOST_PARCELS,
  ParcelLabel,
  labelProblem,
} from '@marketplace/selling/shipping/util';

export interface Weighed {
  readonly weight?: number;
  readonly parcels?: number;
}

/** One parcel on the table: whose it is, what it weighs, and how many there are of it. */
@Component({
  selector: 'selling-label-row',
  imports: [Checkbox, FormField, Input, Link, MarketLink, TextPipe],
  template: `@let shown = label();
    <ds-checkbox
      [checked]="chosen()"
      [disabled]="!!problem()"
      [label]="'Print {number}' | text: { number: shown.orderNumber }"
      (checkedChange)="picked.emit($event)"
    />
    <div class="who">
      <a dsLink [coreMarketLink]="'selling/sales/sale/' + shown.orderId">{{
        shown.orderNumber
      }}</a>
      <address>
        {{ shown.receiver.name }}, {{ shown.receiver.address.join(', ') }}
      </address>
      <p>{{ shown.carrier }}</p>
      @if (shown.instructions; as instructions) {
        <p>“{{ instructions }}”</p>
      }
    </div>
    <ds-form-field
      [label]="'Weight' | text"
      [note]="'kg' | text"
      [error]="problem() ?? '' | text"
    >
      <input
        dsInput
        type="number"
        inputmode="decimal"
        min="0.05"
        step="0.05"
        [value]="'' + shown.weight"
        (change)="write('weight', $event)"
      />
    </ds-form-field>
    <ds-form-field [label]="'Parcels' | text">
      <input
        dsInput
        type="number"
        inputmode="numeric"
        min="1"
        [max]="most"
        [value]="'' + shown.parcels"
        (change)="write('parcels', $event)"
      />
    </ds-form-field>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr 1fr;
      gap: calc(var(--space) * 3);
      align-items: start;
      padding-block: calc(var(--space) * 4);
      border-block-end: 1px solid var(--color-border);
    }
    .who {
      grid-column: 2 / -1;
    }
    ds-form-field:first-of-type {
      grid-column-start: 2;
    }
    address,
    p {
      margin: var(--space) 0 0;
      color: var(--color-text-muted);
      font-style: normal;
    }
    @container (inline-size > 44rem) {
      :host {
        grid-template-columns: auto 1fr 9rem 7rem;
      }
      .who {
        grid-column: auto;
      }
      ds-form-field:first-of-type {
        grid-column-start: auto;
      }
    }
  `,
})
export class LabelRow {
  readonly label = input.required<ParcelLabel>();
  readonly chosen = input(false);
  readonly picked = output<boolean>();
  readonly weighed = output<Weighed>();

  protected readonly most = MOST_PARCELS;
  protected readonly problem = computed(() => labelProblem(this.label()));

  protected write(name: keyof Weighed, event: Event): void {
    this.weighed.emit({
      [name]: Number((event.target as HTMLInputElement).value) || 0,
    });
  }
}
