import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COLLECTION_KIND_OPTIONS,
  Collection,
} from '@marketplace/entities/collection/model';

import { CollectionLabel } from '../collection-label/collection-label';
import { CollectionTitlePipe } from '../collection-title-pipe';

/** One collection on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-collection-print-sheet',
  imports: [
    CollectionLabel,
    CollectionTitlePipe,
    DatePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './collection-print-sheet.html',
  styleUrl: './collection-print-sheet.scss',
})
export class CollectionPrintSheet {
  readonly collection = input.required<Collection>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COLLECTION_KIND_OPTIONS = COLLECTION_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
