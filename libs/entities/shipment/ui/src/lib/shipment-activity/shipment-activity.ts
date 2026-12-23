import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Shipment } from '@marketplace/entities/shipment/model';

import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** What happened to one delivery and what is still ahead, from its dates. */
@Component({
  selector: 'entity-shipment-activity',
  imports: [DatePipe, NumberPipe, ShipmentTitlePipe, TextPipe],
  templateUrl: './shipment-activity.html',
  styleUrl: './shipment-activity.scss',
})
export class ShipmentActivity {
  readonly shipment = input.required<Shipment>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Sent', at: this.shipment().sentAt },
      { label: 'Arrives', at: this.shipment().expectedAt },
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
