import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COLLECTION_KIND_OPTIONS,
  Collection,
} from '@marketplace/entities/collection/model';

import { CollectionTitlePipe } from '../collection-title-pipe';

/** All collections as one table for paper, with sums below. */
@Component({
  selector: 'entity-collection-list-sheet',
  imports: [CollectionTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './collection-list-sheet.html',
  styleUrl: './collection-list-sheet.scss',
})
export class CollectionListSheet {
  readonly collections = input.required<readonly Collection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.collections();
    return {
      followers: all.reduce((total, one) => total + (one.followers ?? 0), 0),
    };
  });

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
