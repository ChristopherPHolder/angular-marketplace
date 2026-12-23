import { Component, input, signal } from '@angular/core';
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

/** Everything about one collection beside a list, in groups that fold. */
@Component({
  selector: 'entity-collection-detail-panel',
  imports: [CollectionTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './collection-detail-panel.html',
  styleUrl: './collection-detail-panel.scss',
})
export class CollectionDetailPanel {
  readonly collection = input.required<Collection>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COLLECTION_KIND_OPTIONS = COLLECTION_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.collection().id);
    this.copied.set(true);
  }
}
