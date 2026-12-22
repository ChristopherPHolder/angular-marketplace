import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EnergyPipe } from '../energy-pipe';
import { GramsPipe } from '../grams-pipe';
import { NutritionTable, readNutritionTable } from '../nutrition-table';

/** Next to other listings: what most people compare. */
@Component({
  selector: 'field-nutrition-table-comparison-cell',
  imports: [EnergyPipe, GramsPipe, TextPipe],
  template: `
    @if (value(); as table) {
      <div>{{ table.energy | energy: 'short' }}</div>
      @if (table.sugars !== undefined) {
        <div>{{ 'Sugars' | text }} {{ table.sugars | grams }}</div>
      }
      @if (table.protein !== undefined) {
        <div>{{ 'Protein' | text }} {{ table.protein | grams }}</div>
      }
      <div class="per">{{ 'per {amount}' | text: { amount: table.per } }}</div>
    }
  `,
  styles: `
    .per {
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class NutritionTableComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NutritionTable | undefined, unknown>(undefined, {
    transform: readNutritionTable,
  });
}
