import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  COLLECTION_KIND_OPTIONS,
  COLLECTION_STATUSES,
  Collection,
  collectionOption,
} from '@marketplace/entities/collection/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-collection-summary',
  imports: [Badge, DatePipe, Icon, NumberPipe, TextPipe],
  templateUrl: './collection-summary.html',
  styleUrl: './collection-summary.scss',
})
export class CollectionSummary {
  readonly collection = input.required<Collection>();

  protected readonly status = computed(() =>
    collectionOption(COLLECTION_STATUSES, this.collection().status),
  );
  protected readonly kindOption = computed(() =>
    collectionOption(COLLECTION_KIND_OPTIONS, this.collection().kind),
  );
}
