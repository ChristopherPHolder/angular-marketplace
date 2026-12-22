import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { classesOf } from '../energy-class';
import { EnergyLetter } from '../energy-letter/energy-letter';

/** Beside the search results: one press for a class and everything better. */
@Component({
  selector: 'field-energy-class-filter',
  imports: [Button, EnergyLetter, TextPipe],
  templateUrl: './energy-class-filter.html',
  styleUrl: './energy-class-filter.scss',
})
export class EnergyClassFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly scale = computed(() => classesOf(this.attribute()));
  protected readonly worst = computed(() =>
    this.scale().findLast((letter) => this.value().includes(letter)),
  );
  protected readonly name = inject(UniqueIds).next('field-energy-class');

  protected choose(letter: string): void {
    const scale = this.scale();
    this.valueChange.emit(scale.slice(0, scale.indexOf(letter) + 1));
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
