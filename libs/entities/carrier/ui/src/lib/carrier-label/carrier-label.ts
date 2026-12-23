import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CARRIER_STATUSES,
  Carrier,
  carrierOption,
} from '@marketplace/entities/carrier/model';

/** Where it stands, in a word and a color: being set up, in use, paused, ended. */
@Component({
  selector: 'entity-carrier-label',
  imports: [Badge, TextPipe],
  templateUrl: './carrier-label.html',
  styleUrl: './carrier-label.scss',
})
export class CarrierLabel {
  readonly carrier = input.required<Carrier>();

  protected readonly status = computed(() =>
    carrierOption(CARRIER_STATUSES, this.carrier().status),
  );
}
