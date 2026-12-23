import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PARTNER_STATUSES,
  Partner,
  partnerOption,
} from '@marketplace/entities/partner/model';

/** Where it stands, in a word and a color: wants to join, active, paused, declined, ended. */
@Component({
  selector: 'entity-partner-label',
  imports: [Badge, TextPipe],
  templateUrl: './partner-label.html',
  styleUrl: './partner-label.scss',
})
export class PartnerLabel {
  readonly partner = input.required<Partner>();

  protected readonly status = computed(() =>
    partnerOption(PARTNER_STATUSES, this.partner().status),
  );
}
