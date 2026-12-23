import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Item } from '@marketplace/entities/item/model';

import { ItemTitlePipe } from '../item-title-pipe';

/** What happened to one item and what is still ahead, from its dates. */
@Component({
  selector: 'entity-item-activity',
  imports: [DatePipe, ItemTitlePipe, NumberPipe, TextPipe],
  templateUrl: './item-activity.html',
  styleUrl: './item-activity.scss',
})
export class ItemActivity {
  readonly item = input.required<Item>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Updated', at: this.item().updatedAt }]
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
