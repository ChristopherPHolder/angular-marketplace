import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { hasColours, scaleOf } from '../grade';
import { GradeStep } from '../grade-step/grade-step';

/** Beside the search results. Whoever is fine with "good" is fine with "like new". */
@Component({
  selector: 'field-grade-filter',
  imports: [Button, GradeStep, Radio, RadioOption, TextPipe],
  templateUrl: './grade-filter.html',
  styleUrl: './grade-filter.scss',
})
export class GradeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly isColoured = computed(() =>
    hasColours(this.attribute().settings),
  );
  protected readonly scale = computed(() => scaleOf(this.attribute()));
  protected readonly name = inject(UniqueIds).next('field-grade');
  /** The lowest grade among what is filtered by. */
  protected readonly worst = computed(
    () => this.scale().findLast((grade) => this.value().includes(grade)) ?? '',
  );

  protected choose(grade: string): void {
    const scale = this.scale();
    this.valueChange.emit(
      grade ? scale.slice(0, scale.indexOf(grade) + 1) : undefined,
    );
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
