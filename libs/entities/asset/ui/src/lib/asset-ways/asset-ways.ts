import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';

import { AssetBoard } from '../asset-board/asset-board';
import { AssetMonth } from '../asset-month/asset-month';
import { AssetTimeline } from '../asset-timeline/asset-timeline';
import { AssetComparison } from '../asset-comparison/asset-comparison';
import { AssetBreakdown } from '../asset-breakdown/asset-breakdown';
import { AssetFigures } from '../asset-figures/asset-figures';
import { AssetWall } from '../asset-wall/asset-wall';
import { AssetListSheet } from '../asset-list-sheet/asset-list-sheet';
import { AssetBulk } from '../asset-bulk/asset-bulk';

/** The things to lend of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-asset-ways',
  imports: [
    AssetBoard,
    AssetBreakdown,
    AssetBulk,
    AssetComparison,
    AssetFigures,
    AssetListSheet,
    AssetMonth,
    AssetTimeline,
    AssetWall,
    TextPipe,
  ],
  templateUrl: './asset-ways.html',
  styleUrl: './asset-ways.scss',
})
export class AssetWays {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Asset['status'];
  }>();

  protected readonly way = signal('list');
}
