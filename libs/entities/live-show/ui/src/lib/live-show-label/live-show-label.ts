import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  LIVE_SHOW_STATUSES,
  LiveShow,
  liveShowOption,
} from '@marketplace/entities/live-show/model';

/** Where it stands, in a word and a color: announced, live now, ended, cancelled. */
@Component({
  selector: 'entity-live-show-label',
  imports: [Badge, TextPipe],
  templateUrl: './live-show-label.html',
  styleUrl: './live-show-label.scss',
})
export class LiveShowLabel {
  readonly liveShow = input.required<LiveShow>();

  protected readonly status = computed(() =>
    liveShowOption(LIVE_SHOW_STATUSES, this.liveShow().status),
  );
}
