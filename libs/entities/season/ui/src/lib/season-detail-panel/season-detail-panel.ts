import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

import { SeasonTitlePipe } from '../season-title-pipe';

/** Everything about one season ticket beside a list, in groups that fold. */
@Component({
  selector: 'entity-season-detail-panel',
  imports: [DatePipe, NumberPipe, SeasonTitlePipe, TextPipe],
  templateUrl: './season-detail-panel.html',
  styleUrl: './season-detail-panel.scss',
})
export class SeasonDetailPanel {
  readonly season = input.required<Season>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.season().id);
    this.copied.set(true);
  }
}
