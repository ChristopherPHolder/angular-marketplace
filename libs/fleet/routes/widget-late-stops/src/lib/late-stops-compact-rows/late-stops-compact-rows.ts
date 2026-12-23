import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Shipment } from '@marketplace/entities/shipment/model';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { LateStopsOptions } from '../late-stops-options';

/** Many in little space. */
@Component({
  selector: 'fleet-late-stops-compact-rows',
  imports: [ShipmentRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of shipments(); track item.id) {
      <li><entity-shipment-row [shipment]="item" /></li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class LateStopsCompactRows {
  readonly options = input.required<LateStopsOptions>();
  readonly shipments = input.required<readonly Shipment[]>();
}
