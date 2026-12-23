import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** What happened to one supplier and what is still ahead, from its dates. */
@Component({
  selector: 'entity-supplier-activity',
  imports: [DatePipe, NumberPipe, SupplierTitlePipe, TextPipe],
  templateUrl: './supplier-activity.html',
  styleUrl: './supplier-activity.scss',
})
export class SupplierActivity {
  readonly supplier = input.required<Supplier>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Supplier since', at: this.supplier().since }]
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
