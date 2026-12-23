import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { LOT_STATUSES, Lot, lotOption } from '@marketplace/entities/lot/model';

/** Where it stands, in a word and a color: being described, open for bids, sold, settled, not sold, withdrawn. */
@Component({
  selector: 'entity-lot-label',
  imports: [Badge, TextPipe],
  templateUrl: './lot-label.html',
  styleUrl: './lot-label.scss',
})
export class LotLabel {
  readonly lot = input.required<Lot>();

  protected readonly status = computed(() =>
    lotOption(LOT_STATUSES, this.lot().status),
  );
}
