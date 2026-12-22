import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
  Collection,
  collectionOption,
  collectionTitle,
} from '@marketplace/entities/collection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-collection-row',
  imports: [Badge, CardLink, DatePipe, Image, MarketLink, NumberPipe, TextPipe],
  templateUrl: './collection-row.html',
  styleUrl: './collection-row.scss',
})
export class CollectionRow {
  readonly collection = input.required<Collection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => collectionTitle(this.collection()));
  protected readonly status = computed(() =>
    collectionOption(COLLECTION_STATUSES, this.collection().status),
  );
  protected readonly kindOption = computed(() =>
    collectionOption(COLLECTION_KIND_OPTIONS, this.collection().kind),
  );
}
