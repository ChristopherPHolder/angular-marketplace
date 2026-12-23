import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

import { CoverTitlePipe } from '../cover-title-pipe';

/** Everything about one cover beside a list, in groups that fold. */
@Component({
  selector: 'entity-cover-detail-panel',
  imports: [CoverTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './cover-detail-panel.html',
  styleUrl: './cover-detail-panel.scss',
})
export class CoverDetailPanel {
  readonly cover = input.required<Cover>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.cover().id);
    this.copied.set(true);
  }
}
