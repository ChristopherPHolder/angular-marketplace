import { Component, booleanAttribute, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import { Listing } from '@marketplace/entities/listing/model';

import { ListingLabel } from '../listing-label/listing-label';

/** The first picture, with what people have to know before they open it. */
@Component({
  selector: 'entity-listing-picture',
  imports: [Badge, Image, ListingLabel, TextPipe],
  templateUrl: './listing-picture.html',
  styleUrl: './listing-picture.scss',
})
export class ListingPicture {
  readonly listing = input.required<Listing>();

  readonly ratio = input('4 / 3');
  /** Without anything written on it. */
  readonly plain = input(false, { transform: booleanAttribute });
}
