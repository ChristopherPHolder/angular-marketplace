import { Component, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { ADDRESS_USE_OPTIONS } from '@marketplace/entities/address/model';

/**
 * Narrows a list of addresses down to one used for. An empty text means all of
 * them.
 */
@Component({
  selector: 'listing-location-filter',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control
    [label]="'Used for' | text"
    [(value)]="value"
  >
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
export class LocationFilter {
  readonly value = model('');

  protected readonly options = ADDRESS_USE_OPTIONS;
}
