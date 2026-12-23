import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  COVER_STATUSES,
  Cover,
  coverOption,
} from '@marketplace/entities/cover/model';

/** Where it stands, in a word and a color: offered, covered, ran out, cancelled. */
@Component({
  selector: 'entity-cover-label',
  imports: [Badge, TextPipe],
  templateUrl: './cover-label.html',
  styleUrl: './cover-label.scss',
})
export class CoverLabel {
  readonly cover = input.required<Cover>();

  protected readonly status = computed(() =>
    coverOption(COVER_STATUSES, this.cover().status),
  );
}
