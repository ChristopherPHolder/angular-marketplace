import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Collection } from '@marketplace/entities/collection/model';

import { CollectionTitlePipe } from '../collection-title-pipe';

/** What happened to one collection and what is still ahead, from its dates. */
@Component({
  selector: 'entity-collection-activity',
  imports: [CollectionTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './collection-activity.html',
  styleUrl: './collection-activity.scss',
})
export class CollectionActivity {
  readonly collection = input.required<Collection>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Updated', at: this.collection().updatedAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
