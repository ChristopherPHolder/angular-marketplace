import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { EntryStore } from '@marketplace/venues/entry/data-access';
import {
  PeopleInsideOptions,
  readPeopleInsideOptions,
} from '../people-inside-options';

/** How many are inside right now. */
@Component({
  selector: 'venues-people-inside-widget',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-stat-group divided>
      @for (figure of figures(); track figure.label) {
        <ds-stat
          [label]="figure.label | text"
          [value]="figure.value | number"
        />
      }
    </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class PeopleInsideWidget {
  private readonly widget = injectWidget<PeopleInsideOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EntryStore);
  protected readonly options = readPeopleInsideOptions(this.widget.options);
  private readonly count1 = this.store.count({ status: 'inside' });
  protected readonly figures = computed((): readonly ChartSlice[] => [
    { label: 'Inside', value: this.count1() ?? 0 },
  ]);
}
