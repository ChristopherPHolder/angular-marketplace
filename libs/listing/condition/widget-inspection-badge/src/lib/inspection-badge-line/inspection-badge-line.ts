import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { InspectionBadgeCheck } from '../inspection-badge-check';

/** One line under a price or a title. */
@Component({
  selector: 'listing-inspection-badge-line',
  imports: [DatePipe, Icon],
  template: `@let check = checks()[0];
    <p>
      <ds-icon name="shield" /> <strong>{{ check.name }}</strong>
      <span
        >{{ check.by }} ·
        <time [attr.datetime]="check.day">{{ check.day | date }}</time></span
      >
    </p>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    ds-icon {
      color: var(--color-success);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class InspectionBadgeLine {
  readonly checks = input.required<readonly InspectionBadgeCheck[]>();
}
