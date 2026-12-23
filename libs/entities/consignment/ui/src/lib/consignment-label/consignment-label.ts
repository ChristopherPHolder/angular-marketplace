import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CONSIGNMENT_STATUSES,
  Consignment,
  consignmentOption,
} from '@marketplace/entities/consignment/model';

/** Where it stands, in a word and a color: offered, accepted, in a sale, sold, declined, given back. */
@Component({
  selector: 'entity-consignment-label',
  imports: [Badge, TextPipe],
  templateUrl: './consignment-label.html',
  styleUrl: './consignment-label.scss',
})
export class ConsignmentLabel {
  readonly consignment = input.required<Consignment>();

  protected readonly status = computed(() =>
    consignmentOption(CONSIGNMENT_STATUSES, this.consignment().status),
  );
}
