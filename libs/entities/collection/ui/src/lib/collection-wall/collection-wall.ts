import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Collection } from '@marketplace/entities/collection/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CollectionTitlePipe } from '../collection-title-pipe';

/** The collections by their cover picture, large enough to recognise. */
@Component({
  selector: 'entity-collection-wall',
  imports: [CollectionTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './collection-wall.html',
  styleUrl: './collection-wall.scss',
})
export class CollectionWall {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.collections().filter((one) => one.cover),
  );
  protected readonly without = computed(
    () => this.collections().length - this.pictured().length,
  );
}
