import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { EnergyPipe } from '../energy-pipe';
import { NutritionTable, readNutritionTable } from '../nutrition-table';

/** Nutrition table in a table, one line high. */
@Component({
  selector: 'field-nutrition-table-table-cell',
  imports: [EnergyPipe],
  template: ` {{ value()?.energy | energy: 'short' }} `,
})
export class NutritionTableTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NutritionTable | undefined, unknown>(undefined, {
    transform: readNutritionTable,
  });
}
