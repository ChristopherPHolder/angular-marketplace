import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Item } from '@marketplace/entities/item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ItemTitlePipe } from '../item-title-pipe';

/** The items by their pictures, large enough to recognise. */
@Component({
  selector: 'entity-item-wall',
  imports: [ItemTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './item-wall.html',
  styleUrl: './item-wall.scss',
})
export class ItemWall {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.items().filter((one) => one.pictures?.[0]),
  );
  protected readonly without = computed(
    () => this.items().length - this.pictured().length,
  );
}
