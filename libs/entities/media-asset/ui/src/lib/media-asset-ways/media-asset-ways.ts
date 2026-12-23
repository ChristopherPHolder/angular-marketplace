import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MediaAsset } from '@marketplace/entities/media-asset/model';

import { MediaAssetBoard } from '../media-asset-board/media-asset-board';
import { MediaAssetMonth } from '../media-asset-month/media-asset-month';
import { MediaAssetTimeline } from '../media-asset-timeline/media-asset-timeline';
import { MediaAssetComparison } from '../media-asset-comparison/media-asset-comparison';
import { MediaAssetBreakdown } from '../media-asset-breakdown/media-asset-breakdown';
import { MediaAssetFigures } from '../media-asset-figures/media-asset-figures';
import { MediaAssetWall } from '../media-asset-wall/media-asset-wall';
import { MediaAssetListSheet } from '../media-asset-list-sheet/media-asset-list-sheet';
import { MediaAssetBulk } from '../media-asset-bulk/media-asset-bulk';

/** The files of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-media-asset-ways',
  imports: [
    MediaAssetBoard,
    MediaAssetBreakdown,
    MediaAssetBulk,
    MediaAssetComparison,
    MediaAssetFigures,
    MediaAssetListSheet,
    MediaAssetMonth,
    MediaAssetTimeline,
    MediaAssetWall,
    TextPipe,
  ],
  templateUrl: './media-asset-ways.html',
  styleUrl: './media-asset-ways.scss',
})
export class MediaAssetWays {
  readonly mediaAssets = input.required<readonly MediaAsset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: MediaAsset['status'];
  }>();

  protected readonly way = signal('list');
}
