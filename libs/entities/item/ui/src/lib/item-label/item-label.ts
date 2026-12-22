import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ITEM_STATUSES,
  Item,
  itemOption,
} from '@marketplace/entities/item/model';

/** Where it stands, in a word and a color: draft, to approve, approved, no longer sold. */
@Component({
  selector: 'entity-item-label',
  imports: [Badge, TextPipe],
  templateUrl: './item-label.html',
  styleUrl: './item-label.scss',
})
export class ItemLabel {
  readonly item = input.required<Item>();

  protected readonly status = computed(() =>
    itemOption(ITEM_STATUSES, this.item().status),
  );
}
