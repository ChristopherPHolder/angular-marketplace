import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Catalog } from '@marketplace/entities/catalog/model';

import { CatalogTitlePipe } from '../catalog-title-pipe';

/** What happened to one catalog and what is still ahead, from its dates. */
@Component({
  selector: 'entity-catalog-activity',
  imports: [CatalogTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './catalog-activity.html',
  styleUrl: './catalog-activity.scss',
})
export class CatalogActivity {
  readonly catalog = input.required<Catalog>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Valid until', at: this.catalog().validUntil },
      { label: 'Updated', at: this.catalog().updatedAt },
    ]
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
