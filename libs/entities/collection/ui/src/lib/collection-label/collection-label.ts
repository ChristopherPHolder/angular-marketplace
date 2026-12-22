import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  COLLECTION_STATUSES,
  Collection,
  collectionOption,
} from '@marketplace/entities/collection/model';

/** Where it stands, in a word and a color: draft, published, archived. */
@Component({
  selector: 'entity-collection-label',
  imports: [Badge, TextPipe],
  templateUrl: './collection-label.html',
  styleUrl: './collection-label.scss',
})
export class CollectionLabel {
  readonly collection = input.required<Collection>();

  protected readonly status = computed(() =>
    collectionOption(COLLECTION_STATUSES, this.collection().status),
  );
}
