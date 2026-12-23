import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Partner, owedTo } from '@marketplace/entities/partner/model';

/** What people look for in a partner. Every larger view has it in it. */
@Component({
  selector: 'entity-partner-highlight',
  imports: [TextPipe],
  templateUrl: './partner-highlight.html',
  styleUrl: './partner-highlight.scss',
})
export class PartnerHighlight {
  readonly partner = input.required<Partner>();

  protected readonly owed = computed(() => owedTo(this.partner()));
}
