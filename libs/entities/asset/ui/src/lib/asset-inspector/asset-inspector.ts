import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';

import { AssetDetailPanel } from '../asset-detail-panel/asset-detail-panel';
import { AssetPrintSheet } from '../asset-print-sheet/asset-print-sheet';
import { AssetQuickEdit } from '../asset-quick-edit/asset-quick-edit';
import { AssetActivity } from '../asset-activity/asset-activity';
import { AssetFlow } from '../asset-flow/asset-flow';

/** More ways to look at one thing to lend. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-asset-inspector',
  imports: [
    AssetActivity,
    AssetDetailPanel,
    AssetFlow,
    AssetPrintSheet,
    AssetQuickEdit,
    TextPipe,
  ],
  templateUrl: './asset-inspector.html',
  styleUrl: './asset-inspector.scss',
})
export class AssetInspector {
  readonly asset = input.required<Asset>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Asset>>();

  protected readonly way = signal('');
}
