import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Table } from '@marketplace/design-system/table';
import { DailySharePipe } from '../daily-share-pipe';
import { EnergyPipe } from '../energy-pipe';
import { GramsPipe } from '../grams-pipe';
import {
  NUTRIENTS,
  NutritionTable,
  readNutritionTable,
} from '../nutrition-table';

/** Nutrition table on the page of a listing. */
@Component({
  selector: 'field-nutrition-table-display',
  imports: [DailySharePipe, EnergyPipe, GramsPipe, Table, TextPipe],
  templateUrl: './nutrition-table-display.html',
  styles: `
    :host {
      display: block;
      max-inline-size: 28em;
    }
    caption {
      padding-block-end: var(--space);
      font-weight: 600;
      text-align: start;
    }
    th[scope='row'] {
      font-weight: inherit;
      text-align: start;
    }
    th.within {
      padding-inline-start: calc(var(--space) * 6);
      color: var(--color-text-muted);
    }
    abbr {
      text-decoration: none;
    }
  `,
})
export class NutritionTableDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NutritionTable | undefined, unknown>(undefined, {
    transform: readNutritionTable,
  });

  protected readonly nutrients = NUTRIENTS;
}
