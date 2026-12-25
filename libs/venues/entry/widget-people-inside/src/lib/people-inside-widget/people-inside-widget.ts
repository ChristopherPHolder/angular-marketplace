import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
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
  imports: [NumberPipe, Stat, StatGroup, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      <ds-stat-group divided>
        @for (figure of figures(); track figure.label) {
          <ds-stat
            [label]="figure.label | text"
            [value]="figure.value | number"
          />
        }</ds-stat-group></ng-template
  ></core-widget-frame>`,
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
