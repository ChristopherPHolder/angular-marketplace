import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Input } from '@marketplace/design-system/input';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Slider } from '@marketplace/design-system/slider';
import { formatOf, readAs } from '../number';

/** Number beside the search results. */
@Component({
  selector: 'field-number-filter',
  imports: [Input, NumberInput, Slider, TextPipe],
  templateUrl: './number-filter.html',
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
    ds-slider {
      flex: 1;
    }
  `,
})
export class NumberFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
  protected readonly thisYear = new Date().getUTCFullYear();
  protected readonly least = computed(() => this.value().min ?? null);
  protected readonly write = (least: number): string =>
    least
      ? this.texts.text('At least {share}', {
          share: this.texts.number(least / 100, { style: 'percent' }),
        })
      : this.texts.text('Any');

  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, text: string): void {
    const range = { ...this.value(), [end]: text ? Number(text) : undefined };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }

  /** The least it has to be. */
  protected choose(least: number | null): void {
    this.valueChange.emit(least ? { min: least } : undefined);
  }

  /** Waits for the fourth digit: nobody means the year 20. */
  protected limitYear(end: keyof RangeFilter, text: string): void {
    if (!text || readAs(text, 'year')) this.limit(end, text);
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
