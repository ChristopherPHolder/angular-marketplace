import { Component, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { METRIC_GROUP_OPTIONS } from '@marketplace/entities/metric/model';

/**
 * Narrows a list of numbers down to one topic. An empty text means all of
 * them.
 */
@Component({
  selector: 'insights-search-terms-filter',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control [label]="'Topic' | text" [(value)]="value">
    <ds-segmented-option value="">{{ 'All' | text }}</ds-segmented-option>
    @for (option of options; track option.value) {
      <ds-segmented-option [value]="option.value">{{
        option.label | text
      }}</ds-segmented-option>
    }
  </ds-segmented-control>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 100%;
      overflow-x: auto;
      scrollbar-width: thin;
    }
  `,
})
export class SearchTermsFilter {
  readonly value = model('');

  protected readonly options = METRIC_GROUP_OPTIONS;
}
