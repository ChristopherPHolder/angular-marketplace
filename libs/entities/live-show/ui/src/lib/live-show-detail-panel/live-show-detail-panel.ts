import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** Everything about one live show beside a list, in groups that fold. */
@Component({
  selector: 'entity-live-show-detail-panel',
  imports: [DatePipe, LiveShowTitlePipe, NumberPipe, TextPipe],
  templateUrl: './live-show-detail-panel.html',
  styleUrl: './live-show-detail-panel.scss',
})
export class LiveShowDetailPanel {
  readonly liveShow = input.required<LiveShow>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.liveShow().id);
    this.copied.set(true);
  }
}
