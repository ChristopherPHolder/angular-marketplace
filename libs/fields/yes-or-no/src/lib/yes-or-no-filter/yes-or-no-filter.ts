import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';

/** Beside the search results. Most people want it or don't care, but some want none. */
@Component({
  selector: 'field-yes-or-no-filter',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `
    <ds-segmented-control
      stretched
      [label]="attribute().label | text"
      [value]="answer()"
      (valueChange)="choose($event)"
    >
      <ds-segmented-option value="">{{ 'Any' | text }}</ds-segmented-option>
      <ds-segmented-option value="yes">{{ 'Yes' | text }}</ds-segmented-option>
      <ds-segmented-option value="no">{{ 'No' | text }}</ds-segmented-option>
    </ds-segmented-control>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class YesOrNoFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean | undefined, unknown>(undefined, {
    transform: (value) => (typeof value === 'boolean' ? value : undefined),
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly answer = computed(() => {
    const wanted = this.value();
    return wanted === undefined ? '' : wanted ? 'yes' : 'no';
  });

  protected choose(answer: string): void {
    this.valueChange.emit(answer ? answer === 'yes' : undefined);
  }
}
