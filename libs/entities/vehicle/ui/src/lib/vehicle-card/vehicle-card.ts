import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Vehicle } from '@marketplace/entities/vehicle/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VehicleHighlight } from '../vehicle-highlight/vehicle-highlight';
import { VehicleLabel } from '../vehicle-label/vehicle-label';
import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** Vehicle for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-vehicle-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    VehicleHighlight,
    VehicleLabel,
    VehicleTitlePipe,
  ],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  readonly vehicle = input.required<Vehicle>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
