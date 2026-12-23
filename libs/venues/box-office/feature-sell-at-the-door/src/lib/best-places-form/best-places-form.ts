import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import type { PriceZone } from '@marketplace/entities/venue-event/model';
import type { PlaceWish } from '@marketplace/venues/box-office/util';
import { NumberField } from '@marketplace/venues/halls/ui';

/** "Two next to each other, please": quicker than looking for them on the plan. */
@Component({
  selector: 'venues-best-places-form',
  imports: [Button, FormField, NumberField, Select, TextPipe],
  template: `
    <venues-number-field
      label="People"
      [min]="1"
      [max]="most()"
      [(value)]="people"
    />
    <ds-form-field [label]="'Price' | text">
      <select dsSelect [(value)]="zoneId">
        <option value="">{{ 'The best ones' | text }}</option>
        @for (one of zones(); track one.id) {
          <option [value]="one.id">{{ one.name }}</option>
        }
      </select>
    </ds-form-field>
    <button
      dsButton
      type="button"
      variant="secondary"
      (click)="wished.emit(wish())"
    >
      {{ 'Find places' | text }}
    </button>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 4);
    }
    ds-form-field {
      flex: 0 1 12rem;
    }
  `,
})
export class BestPlacesForm {
  readonly zones = input.required<readonly PriceZone[]>();
  /** So many can be sold at once. */
  readonly most = input.required<number>();
  readonly wished = output<PlaceWish>();

  protected readonly people = signal(2);
  protected readonly zoneId = signal('');
  protected readonly wish = computed(() => ({
    people: this.people(),
    zoneId: this.zoneId() || undefined,
  }));
}
