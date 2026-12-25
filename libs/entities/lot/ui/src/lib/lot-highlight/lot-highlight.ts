import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Lot, nextLotBid } from '@marketplace/entities/lot/model';

/** What people look for in a lot. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-lot-highlight',
  imports: [TextPipe],
  templateUrl: './lot-highlight.html',
})
export class LotHighlight {
  readonly lot = input.required<Lot>();

  protected readonly next = computed(() => nextLotBid(this.lot()));
}
