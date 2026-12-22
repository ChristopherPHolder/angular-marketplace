import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { TooltipTrigger } from '@marketplace/design-system/tooltip';
import { ConditionSummaryStanding } from '../condition-summary-standing';

/** Only the level, to put beside a title. */
@Component({
  selector: 'listing-condition-summary-badge',
  imports: [Badge, TextPipe, TooltipTrigger],
  template: `<ds-badge
    size="medium"
    [tone]="standing().tone"
    [dsTooltip]="standing().text | text"
    tabindex="0"
  >
    {{ standing().name | text }}
  </ds-badge>`,
})
export class ConditionSummaryBadge {
  readonly standing = input.required<ConditionSummaryStanding>();
}
