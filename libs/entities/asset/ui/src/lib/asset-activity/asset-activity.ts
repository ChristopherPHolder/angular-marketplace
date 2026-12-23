import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';

import { AssetTitlePipe } from '../asset-title-pipe';

/** What happened to one thing to lend and what is still ahead, from its dates. */
@Component({
  selector: 'entity-asset-activity',
  imports: [AssetTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './asset-activity.html',
  styleUrl: './asset-activity.scss',
})
export class AssetActivity {
  readonly asset = input.required<Asset>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Service due', at: this.asset().serviceDueAt }]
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
