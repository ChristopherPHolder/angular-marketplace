import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';

import { SellerHighlight } from '../seller-highlight/seller-highlight';
import { SellerLabel } from '../seller-label/seller-label';
import { SellerTitlePipe } from '../seller-title-pipe';

/** The top of a page about one seller. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-seller-header',
  imports: [
    Avatar,
    NumberPipe,
    Rating,
    SellerHighlight,
    SellerLabel,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-header.html',
  styleUrl: './seller-header.scss',
})
export class SellerHeader {
  readonly seller = input.required<Seller>();
}
