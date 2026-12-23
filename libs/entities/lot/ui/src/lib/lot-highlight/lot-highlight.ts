import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Lot, nextLotBid } from '@marketplace/entities/lot/model';

/** What people look for in a lot. Every larger view has it in it. */
@Component({
  selector: 'entity-lot-highlight',
  imports: [TextPipe],
  templateUrl: './lot-highlight.html',
  styleUrl: './lot-highlight.scss',
})
export class LotHighlight {
  readonly lot = input.required<Lot>();

  protected readonly next = computed(() => nextLotBid(this.lot()));
}
