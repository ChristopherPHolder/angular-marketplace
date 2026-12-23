import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  RELEASE_STATUSES,
  Release,
  releaseOption,
} from '@marketplace/entities/release/model';

/** Where it stands, in a word and a color: planned, rolling out, live, taken back, cancelled. */
@Component({
  selector: 'entity-release-label',
  imports: [Badge, TextPipe],
  templateUrl: './release-label.html',
  styleUrl: './release-label.scss',
})
export class ReleaseLabel {
  readonly release = input.required<Release>();

  protected readonly status = computed(() =>
    releaseOption(RELEASE_STATUSES, this.release().status),
  );
}
