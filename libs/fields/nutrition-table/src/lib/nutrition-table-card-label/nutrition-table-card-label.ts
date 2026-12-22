import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { EnergyPipe } from '../energy-pipe';
import { NutritionTable, readNutritionTable } from '../nutrition-table';

/** Nutrition table on a card, where there is room for a few letters. */
@Component({
  selector: 'field-nutrition-table-card-label',
  imports: [EnergyPipe],
  template: ` {{ value()?.energy | energy: 'short' }} `,
})
export class NutritionTableCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NutritionTable | undefined, unknown>(undefined, {
    transform: readNutritionTable,
  });
}
