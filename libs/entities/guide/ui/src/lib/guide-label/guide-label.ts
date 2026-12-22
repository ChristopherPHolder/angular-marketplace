import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Guide, guideTitle } from '@marketplace/entities/guide/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-guide-label',
  imports: [Icon, MarketLink],
  templateUrl: './guide-label.html',
  styleUrl: './guide-label.scss',
})
export class GuideLabel {
  readonly guide = input.required<Guide>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => guideTitle(this.guide()));
}
