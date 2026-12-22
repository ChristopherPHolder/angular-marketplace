import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  GUIDE_KIND_OPTIONS,
  GUIDE_STATUSES,
  Guide,
  guideOption,
  guideTitle,
} from '@marketplace/entities/guide/model';

import { GuideHighlight } from '../guide-highlight/guide-highlight';

/** The top of a page about one guide. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-guide-header',
  imports: [Badge, GuideHighlight, Image, NumberPipe, TextPipe],
  templateUrl: './guide-header.html',
  styleUrl: './guide-header.scss',
})
export class GuideHeader {
  readonly guide = input.required<Guide>();

  protected readonly title = computed(() => guideTitle(this.guide()));
  protected readonly status = computed(() =>
    guideOption(GUIDE_STATUSES, this.guide().status),
  );
  protected readonly kindOption = computed(() =>
    guideOption(GUIDE_KIND_OPTIONS, this.guide().kind),
  );
}
