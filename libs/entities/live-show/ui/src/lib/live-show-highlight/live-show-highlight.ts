import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  LiveShow,
  isLiveShowSoon,
} from '@marketplace/entities/live-show/model';

/** What people look for in a live show. Every larger view has it in it. */
@Component({
  selector: 'entity-live-show-highlight',
  imports: [Badge, TextPipe],
  templateUrl: './live-show-highlight.html',
  styleUrl: './live-show-highlight.scss',
})
export class LiveShowHighlight {
  readonly liveShow = input.required<LiveShow>();

  protected readonly soon = computed(() => isLiveShowSoon(this.liveShow()));
}
