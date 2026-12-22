import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  Collection,
  collectionTitle,
} from '@marketplace/entities/collection/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-collection-label',
  imports: [Icon, MarketLink],
  templateUrl: './collection-label.html',
  styleUrl: './collection-label.scss',
})
export class CollectionLabel {
  readonly collection = input.required<Collection>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => collectionTitle(this.collection()));
}
