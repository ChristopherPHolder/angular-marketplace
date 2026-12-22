import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Case, caseTitle } from '@marketplace/entities/case/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-case-label',
  imports: [Icon, MarketLink],
  templateUrl: './case-label.html',
  styleUrl: './case-label.scss',
})
export class CaseLabel {
  readonly case = input.required<Case>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => caseTitle(this.case()));
}
