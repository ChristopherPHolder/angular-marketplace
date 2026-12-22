import { Component, input } from '@angular/core';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { TooltipTrigger } from '@marketplace/design-system/tooltip';
import { InspectionBadgeCheck } from '../inspection-badge-check';

/** A small label for each, which explains itself on pointing at it. */
@Component({
  selector: 'listing-inspection-badge-compact',
  imports: [Badge, Icon, TooltipTrigger],
  template: `<div class="labels">
    @for (check of checks(); track check.name) {
      <ds-badge tone="success" tabindex="0" [dsTooltip]="check.text"
        ><ds-icon name="check" [size]="14" /> {{ check.name }}</ds-badge
      >
    }
  </div>`,
  styles: `
    .labels {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class InspectionBadgeCompact {
  readonly checks = input.required<readonly InspectionBadgeCheck[]>();
}
