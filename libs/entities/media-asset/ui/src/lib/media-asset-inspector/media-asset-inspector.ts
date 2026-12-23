import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MediaAsset } from '@marketplace/entities/media-asset/model';

import { MediaAssetDetailPanel } from '../media-asset-detail-panel/media-asset-detail-panel';
import { MediaAssetPrintSheet } from '../media-asset-print-sheet/media-asset-print-sheet';
import { MediaAssetQuickEdit } from '../media-asset-quick-edit/media-asset-quick-edit';
import { MediaAssetActivity } from '../media-asset-activity/media-asset-activity';
import { MediaAssetFlow } from '../media-asset-flow/media-asset-flow';

/** More ways to look at one file. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-media-asset-inspector',
  imports: [
    MediaAssetActivity,
    MediaAssetDetailPanel,
    MediaAssetFlow,
    MediaAssetPrintSheet,
    MediaAssetQuickEdit,
    TextPipe,
  ],
  templateUrl: './media-asset-inspector.html',
  styleUrl: './media-asset-inspector.scss',
})
export class MediaAssetInspector {
  readonly mediaAsset = input.required<MediaAsset>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<MediaAsset>>();

  protected readonly way = signal('');
}
