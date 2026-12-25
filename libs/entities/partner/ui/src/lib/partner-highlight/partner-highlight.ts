import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Partner, owedTo } from '@marketplace/entities/partner/model';

/** What people look for in a partner. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-partner-highlight',
  imports: [TextPipe],
  templateUrl: './partner-highlight.html',
})
export class PartnerHighlight {
  readonly partner = input.required<Partner>();

  protected readonly owed = computed(() => owedTo(this.partner()));
}
