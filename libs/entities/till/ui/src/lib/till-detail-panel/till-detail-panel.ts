import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

import { TillTitlePipe } from '../till-title-pipe';

/** Everything about one till beside a list, in groups that fold. */
@Component({
  selector: 'entity-till-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, TextPipe, TillTitlePipe],
  templateUrl: './till-detail-panel.html',
  styleUrl: './till-detail-panel.scss',
})
export class TillDetailPanel {
  readonly till = input.required<Till>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.till().id);
    this.copied.set(true);
  }
}
