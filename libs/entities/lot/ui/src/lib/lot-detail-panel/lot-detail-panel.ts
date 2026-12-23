import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

import { LotTitlePipe } from '../lot-title-pipe';

/** Everything about one lot beside a list, in groups that fold. */
@Component({
  selector: 'entity-lot-detail-panel',
  imports: [DatePipe, LotTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './lot-detail-panel.html',
  styleUrl: './lot-detail-panel.scss',
})
export class LotDetailPanel {
  readonly lot = input.required<Lot>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.lot().id);
    this.copied.set(true);
  }
}
