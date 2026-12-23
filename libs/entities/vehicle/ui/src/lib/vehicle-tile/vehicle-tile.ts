import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Vehicle } from '@marketplace/entities/vehicle/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-vehicle-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, VehicleTitlePipe],
  templateUrl: './vehicle-tile.html',
  styleUrl: './vehicle-tile.scss',
})
export class VehicleTile {
  readonly vehicle = input.required<Vehicle>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
