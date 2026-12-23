import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Form } from '@marketplace/entities/form/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormTitlePipe } from '../form-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-form-tile',
  imports: [CardLink, FormTitlePipe, Icon, MarketLink, NumberPipe],
  templateUrl: './form-tile.html',
  styleUrl: './form-tile.scss',
})
export class FormTile {
  readonly form = input.required<Form>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
