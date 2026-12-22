import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  COLLECTION_KIND_OPTIONS,
  Collection,
  collectionOption,
} from '@marketplace/entities/collection/model';

import { CollectionHighlight } from '../collection-highlight/collection-highlight';
import { CollectionLabel } from '../collection-label/collection-label';
import { CollectionTitlePipe } from '../collection-title-pipe';

/** The top of a page about one collection. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-collection-header',
  imports: [
    Badge,
    CollectionHighlight,
    CollectionLabel,
    CollectionTitlePipe,
    DatePipe,
    Image,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './collection-header.html',
  styleUrl: './collection-header.scss',
})
export class CollectionHeader {
  readonly collection = input.required<Collection>();

  protected readonly kindOption = computed(() =>
    collectionOption(COLLECTION_KIND_OPTIONS, this.collection().kind),
  );
}
