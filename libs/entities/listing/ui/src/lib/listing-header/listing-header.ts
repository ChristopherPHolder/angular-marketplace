import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { Listing } from '@marketplace/entities/listing/model';

import { ListingHighlight } from '../listing-highlight/listing-highlight';
import { ListingLabel } from '../listing-label/listing-label';
import { ListingTitlePipe } from '../listing-title-pipe';

/** The top of a page about one listing. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-listing-header',
  imports: [
    DatePipe,
    Image,
    ListingHighlight,
    ListingLabel,
    ListingTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './listing-header.html',
  styleUrl: './listing-header.scss',
})
export class ListingHeader {
  readonly listing = input.required<Listing>();
}
