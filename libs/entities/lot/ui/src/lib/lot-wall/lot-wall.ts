import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotTitlePipe } from '../lot-title-pipe';

/** The lots by their picture, large enough to recognise. */
@Component({
  selector: 'entity-lot-wall',
  imports: [LotTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './lot-wall.html',
  styleUrl: './lot-wall.scss',
})
export class LotWall {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.lots().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.lots().length - this.pictured().length,
  );
}
