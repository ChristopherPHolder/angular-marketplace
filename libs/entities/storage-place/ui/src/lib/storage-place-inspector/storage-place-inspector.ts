import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { StoragePlace } from '@marketplace/entities/storage-place/model';

import { StoragePlaceDetailPanel } from '../storage-place-detail-panel/storage-place-detail-panel';
import { StoragePlacePrintSheet } from '../storage-place-print-sheet/storage-place-print-sheet';
import { StoragePlaceQuickEdit } from '../storage-place-quick-edit/storage-place-quick-edit';
import { StoragePlaceFlow } from '../storage-place-flow/storage-place-flow';

/** More ways to look at one storage place. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-storage-place-inspector',
  imports: [
    StoragePlaceDetailPanel,
    StoragePlaceFlow,
    StoragePlacePrintSheet,
    StoragePlaceQuickEdit,
    TextPipe,
  ],
  templateUrl: './storage-place-inspector.html',
  styleUrl: './storage-place-inspector.scss',
})
export class StoragePlaceInspector {
  readonly storagePlace = input.required<StoragePlace>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<StoragePlace>>();

  protected readonly way = signal('');
}
