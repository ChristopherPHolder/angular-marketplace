import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { scaleOf } from '../grade';

/** Beside the search results. Whoever is fine with "good" is fine with "like new". */
@Component({
  selector: 'field-grade-filter',
  imports: [Radio, RadioOption, TextPipe],
  template: `
    <ds-radio
      [label]="attribute().label | text"
      [value]="worst()"
      (valueChange)="choose($event)"
    >
      <ds-radio-option value="">{{ 'Any' | text }}</ds-radio-option>
      @for (grade of scale().slice(0, -1); track grade) {
        <ds-radio-option [value]="grade">
          {{
            ($first ? '{grade}' : '{grade} or better')
              | text: { grade: (grade | text) }
          }}
        </ds-radio-option>
      }
    </ds-radio>
  `,
})
export class GradeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly scale = computed(() => scaleOf(this.attribute()));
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
