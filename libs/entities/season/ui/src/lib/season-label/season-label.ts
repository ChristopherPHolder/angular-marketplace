import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SEASON_STATUSES,
  Season,
  seasonOption,
} from '@marketplace/entities/season/model';

/** Where it stands, in a word and a color: draft, on sale, no longer sold. */
@Component({
  selector: 'entity-season-label',
  imports: [Badge, TextPipe],
  templateUrl: './season-label.html',
  styleUrl: './season-label.scss',
})
export class SeasonLabel {
  readonly season = input.required<Season>();

  protected readonly status = computed(() =>
    seasonOption(SEASON_STATUSES, this.season().status),
  );
}
