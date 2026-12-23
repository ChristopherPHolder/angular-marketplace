import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreTitlePipe } from '../store-title-pipe';

/** The stores by their picture, large enough to recognise. */
@Component({
  selector: 'entity-store-wall',
  imports: [MarketLink, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-wall.html',
  styleUrl: './store-wall.scss',
})
export class StoreWall {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.stores().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.stores().length - this.pictured().length,
  );
}
