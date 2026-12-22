import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Slider } from '@marketplace/design-system/slider';

/** Percentage beside the search results. */
@Component({
  selector: 'field-percentage-filter',
  imports: [Slider, TextPipe],
  template: `
    <ds-slider
      showValue
      [label]="attribute().label | text"
      [min]="0"
      [max]="100"
      [step]="5"
      [format]="write"
      [value]="least()"
      (committed)="choose($event)"
    />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class PercentageFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly least = computed(() => this.value().min ?? 0);
  protected readonly write = (least: number): string =>
    least
      ? this.texts.text('At least {share}', {
          share: this.texts.number(least / 100, { style: 'percent' }),
        })
      : this.texts.text('Any');

  protected choose(least: number): void {
    this.valueChange.emit(least ? { min: least } : undefined);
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
