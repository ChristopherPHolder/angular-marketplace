import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { formatQuantity } from '@marketplace/toolkit/units';
import { Between, Limit, Limits, readRange } from '@marketplace/fields/shared';
import { knownUnit, readMeasurementOptions } from '../measurement';

/** Measurement beside the search results. */
@Component({
  selector: 'field-measurement-filter',
  imports: [Between, Limits],
  template: `
    @if (isAway()) {
      <field-limits
        [label]="attribute().label"
        [limits]="limits()"
        [value]="value()"
        (chosen)="valueChange.emit($event)"
      />
    } @else {
      <field-between
        [unit]="attribute().unit"
        [value]="value()"
        (chosen)="valueChange.emit($event)"
      />
    }
  `,
})
export class MeasurementFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly isAway = computed(
    () => readMeasurementOptions(this.attribute().settings).isAway,
  );

  protected readonly limits = computed<readonly Limit[]>(() =>
    [1, 5, 10, 25, 50, 100].map((max) => ({
      label: this.texts.text('Within {distance}', {
        distance: formatQuantity(
          { value: max, unit: knownUnit(this.attribute().unit) ?? 'km' },
          this.texts.language(),
        ),
      }),
      range: { max },
    })),
  );
}
