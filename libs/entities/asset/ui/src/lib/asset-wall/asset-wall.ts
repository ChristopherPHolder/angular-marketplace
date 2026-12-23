import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetTitlePipe } from '../asset-title-pipe';

/** The things to lend by their picture, large enough to recognise. */
@Component({
  selector: 'entity-asset-wall',
  imports: [AssetTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './asset-wall.html',
  styleUrl: './asset-wall.scss',
})
export class AssetWall {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.assets().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.assets().length - this.pictured().length,
  );
}
