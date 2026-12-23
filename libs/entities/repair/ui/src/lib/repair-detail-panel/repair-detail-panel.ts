import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

import { RepairTitlePipe } from '../repair-title-pipe';

/** Everything about one repair beside a list, in groups that fold. */
@Component({
  selector: 'entity-repair-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, RepairTitlePipe, TextPipe],
  templateUrl: './repair-detail-panel.html',
  styleUrl: './repair-detail-panel.scss',
})
export class RepairDetailPanel {
  readonly repair = input.required<Repair>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.repair().id);
    this.copied.set(true);
  }
}
