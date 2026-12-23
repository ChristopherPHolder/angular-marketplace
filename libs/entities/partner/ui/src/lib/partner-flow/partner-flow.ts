import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PARTNER_STATUSES,
  Partner,
  nextPartnerStatuses,
} from '@marketplace/entities/partner/model';

/** Every status one partner can have, where it is now and what may come next. */
@Component({
  selector: 'entity-partner-flow',
  imports: [TextPipe],
  templateUrl: './partner-flow.html',
  styleUrl: './partner-flow.scss',
})
export class PartnerFlow {
  readonly partner = input.required<Partner>();

  protected readonly looking = linkedSignal(() => this.partner().status);
  protected readonly steps = computed(() => {
    const next = nextPartnerStatuses(this.partner());
    return PARTNER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.partner().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPartnerStatuses({
      ...this.partner(),
      status: this.looking(),
    });
    return PARTNER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
