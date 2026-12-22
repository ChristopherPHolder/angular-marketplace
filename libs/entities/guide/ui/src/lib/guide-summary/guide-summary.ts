import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  GUIDE_KIND_OPTIONS,
  GUIDE_STATUSES,
  Guide,
  guideOption,
} from '@marketplace/entities/guide/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-guide-summary',
  imports: [Badge, DatePipe, NumberPipe, TextPipe],
  templateUrl: './guide-summary.html',
  styleUrl: './guide-summary.scss',
})
export class GuideSummary {
  readonly guide = input.required<Guide>();

  protected readonly status = computed(() =>
    guideOption(GUIDE_STATUSES, this.guide().status),
  );
  protected readonly kindOption = computed(() =>
    guideOption(GUIDE_KIND_OPTIONS, this.guide().kind),
  );
}
