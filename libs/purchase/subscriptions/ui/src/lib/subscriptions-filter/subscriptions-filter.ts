import { Component, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { ORDER_STATUSES } from '@marketplace/entities/order/model';

/**
 * Narrows a list of orders down to one status. An empty text means all of
 * them.
 */
@Component({
  selector: 'purchase-subscriptions-filter',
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
export class SubscriptionsFilter {
  readonly value = model('');

  protected readonly options = ORDER_STATUSES;
}
