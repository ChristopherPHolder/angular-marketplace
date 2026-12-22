import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { TooltipTrigger } from '@marketplace/design-system/tooltip';
import { PriceRatingStanding } from '../price-rating-standing';

/** Only the level, to put beside a title. */
@Component({
  selector: 'listing-price-rating-badge',
  imports: [Badge, TextPipe, TooltipTrigger],
  template: `<ds-badge
    size="medium"
    [tone]="standing().tone"
    [dsTooltip]="standing().text | text"
    tabindex="0"
  >
    {{ standing().name | text }} ·
    {{ '{value} % of the usual price' | text: { value: standing().value } }}
  </ds-badge>`,
})
export class PriceRatingBadge {
  readonly standing = input.required<PriceRatingStanding>();
}
