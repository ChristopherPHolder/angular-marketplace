import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { classesOf, readEnergyClass } from '../energy-class';
import { EnergyLetter } from '../energy-letter/energy-letter';

/** Energy class on a card, where there is room for a few letters. */
@Component({
  selector: 'field-energy-class-card-label',
  imports: [EnergyLetter],
  template: `
    @if (value(); as own) {
      <field-energy-letter [letter]="own" [scale]="scale()" />
    }
  `,
})
export class EnergyClassCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEnergyClass,
  });

  protected readonly scale = computed(() => classesOf(this.attribute()));
}
