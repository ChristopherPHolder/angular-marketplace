import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  LiveShow,
  isLiveShowSoon,
} from '@marketplace/entities/live-show/model';

/** What people look for in a live show. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-live-show-highlight',
  imports: [Badge, TextPipe],
  templateUrl: './live-show-highlight.html',
})
export class LiveShowHighlight {
  readonly liveShow = input.required<LiveShow>();

  protected readonly soon = computed(() => isLiveShowSoon(this.liveShow()));
}
