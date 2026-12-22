import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { formatQuantity } from '@marketplace/toolkit/units';
import { knownUnit, readMeasurementOptions } from '../measurement';

/** Measurement beside the search results. */
@Component({
  selector: 'field-measurement-filter',
  imports: [Input, Radio, RadioOption, TextPipe],
  templateUrl: './measurement-filter.html',
  styles: `
    :host {
      display: flex;
      align-items: end;
      gap: calc(var(--space) * 2);
    }
    label {
      flex: 1;
      min-inline-size: 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    .unit {
      padding-block-end: calc(var(--space) * 3);
      color: var(--color-text-muted);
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

  protected readonly limits = computed<
    readonly { label: string; range: RangeFilter }[]
  >(() =>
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
  protected readonly chosen = computed(() => {
    const { min, max } = this.value();
    const limit = this.limits().find(
      ({ range }) => range.min === min && range.max === max,
    );
    return limit?.label ?? '';
  });

  protected choose(label: string): void {
    const limit = this.limits().find((one) => one.label === label);
    this.valueChange.emit(limit?.range);
  }

  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, text: string): void {
    const range = { ...this.value(), [end]: text ? Number(text) : undefined };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
