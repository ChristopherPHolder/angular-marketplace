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
  COLLECTION_STATUSES,
  Collection,
  collectionOption,
  collectionTitle,
} from '@marketplace/entities/collection/model';

import { CollectionHighlight } from '../collection-highlight/collection-highlight';

/** The top of a page about one collection. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-collection-header',
  imports: [Badge, CollectionHighlight, DatePipe, Image, NumberPipe, TextPipe],
  templateUrl: './collection-header.html',
  styleUrl: './collection-header.scss',
})
export class CollectionHeader {
  readonly collection = input.required<Collection>();

  protected readonly title = computed(() => collectionTitle(this.collection()));
  protected readonly status = computed(() =>
    collectionOption(COLLECTION_STATUSES, this.collection().status),
  );
  protected readonly kindOption = computed(() =>
    collectionOption(COLLECTION_KIND_OPTIONS, this.collection().kind),
  );
}
