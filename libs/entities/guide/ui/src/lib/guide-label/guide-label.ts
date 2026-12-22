import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  GUIDE_STATUSES,
  Guide,
  guideOption,
} from '@marketplace/entities/guide/model';

/** Where it stands, in a word and a color: draft, published, archived. */
@Component({
  selector: 'entity-guide-label',
  imports: [Badge, TextPipe],
  templateUrl: './guide-label.html',
  styleUrl: './guide-label.scss',
})
export class GuideLabel {
  readonly guide = input.required<Guide>();

  protected readonly status = computed(() =>
    guideOption(GUIDE_STATUSES, this.guide().status),
  );
}
