import { Component, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LISTING_STATUSES } from '@marketplace/entities/listing/model';

/**
 * Narrows a list of listings down to one status. An empty text means all of
 * them.
 */
@Component({
  selector: 'discovery-recommendations-filter',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control [label]="'Status' | text" [(value)]="value">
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
export class RecommendationsFilter {
  readonly value = model('');

  protected readonly options = LISTING_STATUSES;
}
