import { Component, computed, contentChildren, input } from '@angular/core';
import { Meter } from '@marketplace/design-system/meter';
import { ChecklistItem } from '../checklist-item/checklist-item';

/**
 * What is done and what is left, with how far somebody is. Put
 * `ds-checklist-item` inside.
 */
@Component({
  selector: 'ds-checklist',
  imports: [Meter],
  template: `<h2>{{ heading() }}</h2>
    @if (items().length; as all) {
      <ds-meter
        [value]="done()"
        [max]="all"
        [parts]="all"
        [low]="1"
        [high]="all - 1"
        [optimum]="all"
        [label]="heading()"
        [valueText]="valueText()"
        [hideText]="true"
      />
    }
    <div role="list"><ng-content /></div>`,
  styleUrl: './checklist.scss',
})
export class Checklist {
  readonly heading = input.required<string>();
  /** How far they are, for people who can't see the bar: "2 of 3 done". */
  readonly valueText = input('');

  protected readonly items = contentChildren(ChecklistItem);
  protected readonly done = computed(
    () => this.items().filter((item) => item.done()).length,
  );
}
