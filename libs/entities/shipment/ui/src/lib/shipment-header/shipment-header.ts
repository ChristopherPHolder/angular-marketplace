import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment } from '@marketplace/entities/shipment/model';

import { ShipmentHighlight } from '../shipment-highlight/shipment-highlight';
import { ShipmentLabel } from '../shipment-label/shipment-label';
import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** The top of a page about one delivery. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-shipment-header',
  imports: [
    DatePipe,
    Icon,
    ShipmentHighlight,
    ShipmentLabel,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-header.html',
  styleUrl: './shipment-header.scss',
})
export class ShipmentHeader {
  readonly shipment = input.required<Shipment>();
}
